import { fireEvent, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import apiClient from '../services/apiClient';
import { petService } from '../services/petService';
import { exactMatch } from '../utils/exactMatch';
import { buildBookingsDb, installFakeBookingsApi } from './fakeBookingsApi';
import { renderApp, storeSession, typeInto } from './renderApp';

vi.mock('../services/apiClient', () => ({
  default: { get: vi.fn(), post: vi.fn(), patch: vi.fn(), delete: vi.fn() },
}));

describe('Integración Mascotas y Reservas', () => {
  let db;

  beforeEach(() => {
    db = buildBookingsDb();
    db.users.push({
      id: 'owner-no-pets',
      role: 'propietario',
      name: 'Cristian Calderón',
      email: 'cristian@petcare.co',
      phone: '3163626416',
      location: 'Chapinero, Bogotá',
      passwordHash: 'x',
    });
    db.pets.push({
      id: 'pet-extra-1',
      ownerId: '1',
      name: 'Toby',
      emoji: '🐕',
      breed: 'Beagle',
      size: 'Mediano (10 a 25 kg)',
      status: 'Ficha activa',
      notes: 'Muy tranquilo',
    });
    installFakeBookingsApi(apiClient, db);
  });

  describe('petService', () => {
    it('filtra mascotas por propietario usando exactMatch', async () => {
      const pets = await petService.getByOwner('1');
      expect(apiClient.get).toHaveBeenCalledWith('/pets', {
        params: exactMatch({ ownerId: '1' }),
      });
      expect(pets.map(pet => pet.name)).toEqual(['Luna', 'Toby']);
    });

    it('adjunta ownerId como string al crear una mascota', async () => {
      const created = await petService.create(
        {
          name: 'Angel',
          breed: 'Perro · Yorkie',
          size: 'Pequeño (menos de 10 kg)',
          notes: 'Alérgico al pollo',
        },
        123
      );
      expect(created.ownerId).toBe('123');
      expect(db.pets.at(-1)).toMatchObject({
        ownerId: '123',
        name: 'Angel',
        emoji: '🐕',
      });
    });

    it('rechaza crear una mascota sin ownerId', async () => {
      await expect(
        petService.create({
          name: 'SinDueño',
          breed: 'Perro',
          size: 'Pequeño',
          notes: 'Prueba',
        })
      ).rejects.toThrow('OWNER_ID_REQUIRED');
      expect(apiClient.post).not.toHaveBeenCalled();
    });
  });

  describe('InfoPage', () => {
    it('muestra solo las mascotas y el perfil del propietario autenticado', async () => {
      storeSession('1');
      renderApp('/info');

      expect(await screen.findByText('Luna')).toBeTruthy();
      expect(screen.getByText('Toby')).toBeTruthy();
      expect(screen.queryByText('Rex')).toBeNull();
      expect(
        screen.getByRole('heading', { name: 'Laura Martínez' })
      ).toBeTruthy();
      expect(screen.getByText('laura@petcare.co')).toBeTruthy();
      expect(screen.getByText('315')).toBeTruthy();

      const bookLink = screen.getAllByRole('link', {
        name: /Agendarle cita/,
      })[1];
      expect(bookLink.getAttribute('href')).toBe('/bookings?pet=pet-extra-1');
    });
  });

  describe('flujo propietario completo', () => {
    it('muestra enlace a Mis Mascotas si no tiene mascotas, permite crear una y reservar con ella', async () => {
      storeSession('owner-no-pets');
      const { unmount } = renderApp('/bookings');

      expect(
        await screen.findByText(
          /Necesitas registrar al menos una mascota para agendar una cita/
        )
      ).toBeTruthy();
      const linkToInfo = screen.getByRole('link', {
        name: 'Ir a Mis Mascotas',
      });
      expect(linkToInfo.getAttribute('href')).toBe('/info');
      unmount();

      renderApp('/info');
      expect(
        await screen.findByText('Aún no tienes mascotas registradas')
      ).toBeTruthy();
      expect(
        screen.getByRole('heading', { name: 'Cristian Calderón' })
      ).toBeTruthy();
      expect(screen.getByText('3163626416')).toBeTruthy();

      fireEvent.click(
        screen.getByRole('button', { name: 'Registrar mi primera mascota' })
      );
      typeInto('Nombre de la mascota', 'Negra');
      typeInto('Especie y Raza', 'Perro · Caucásico');
      typeInto(
        'Comportamiento, rutinas o antecedentes médicos',
        'Juguetona con otros perros'
      );
      fireEvent.click(screen.getByRole('button', { name: 'Guardar Mascota' }));

      expect(await screen.findByText('Negra')).toBeTruthy();
      const createdPet = db.pets.find(pet => pet.name === 'Negra');
      expect(createdPet).toMatchObject({ ownerId: 'owner-no-pets' });

      const petBookingLink = screen.getByRole('link', {
        name: /Agendarle cita/,
      });
      expect(petBookingLink.getAttribute('href')).toBe(
        `/bookings?pet=${encodeURIComponent(createdPet.id)}`
      );
      fireEvent.click(petBookingLink);

      const confirm = await screen.findByText(
        '✔ Confirmar y Registrar Reserva'
      );
      const petSelect = screen.getByLabelText(/Mascota que recibirá/);
      await waitFor(() => expect(petSelect.value).toBe(createdPet.id));
      fireEvent.click(confirm);

      expect(
        await screen.findByText('Reserva registrada correctamente.')
      ).toBeTruthy();
      const createdBooking = db.bookings.at(-1);
      expect(createdBooking).toMatchObject({
        ownerId: 'owner-no-pets',
        petId: createdPet.id,
        status: 'pending',
      });
    });

    it('permite a un propietario con varias mascotas elegir cualquiera para reservar', async () => {
      storeSession('1');
      renderApp('/bookings');

      const confirm = await screen.findByText(
        '✔ Confirmar y Registrar Reserva'
      );
      const petSelect = screen.getByLabelText(/Mascota que recibirá/);
      await waitFor(() => expect(petSelect.value).toBe('1'));

      fireEvent.change(petSelect, { target: { value: 'pet-extra-1' } });
      expect(petSelect.value).toBe('pet-extra-1');
      fireEvent.click(confirm);

      expect(
        await screen.findByText('Reserva registrada correctamente.')
      ).toBeTruthy();
      expect(db.bookings.at(-1)).toMatchObject({
        ownerId: '1',
        petId: 'pet-extra-1',
      });
    });
  });
});
