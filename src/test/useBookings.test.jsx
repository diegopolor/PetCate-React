import { act, renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useBookings } from '../pages/bookings/hooks/useBookings';

const mockUser = { id: '1', role: 'propietario' };
vi.mock('../context/useAuth', () => ({
  useAuth: () => ({ user: mockUser }),
}));

const ACTOR = { userId: '1', role: 'propietario', providerId: null };

function buildService(overrides = {}) {
  return {
    resolveActor: vi.fn().mockResolvedValue(ACTOR),
    getAll: vi.fn().mockResolvedValue([{ id: 'booking-001' }]),
    withRelations: vi.fn(async list => list),
    create: vi.fn().mockResolvedValue({ id: 'booking-002' }),
    updateStatus: vi.fn().mockResolvedValue({}),
    ...overrides,
  };
}

describe('useBookings', () => {
  it('carga las reservas con el actor de la sesión', async () => {
    const service = buildService();
    const { result } = renderHook(() => useBookings(service));

    expect(result.current.isLoading).toBe(true);
    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(service.resolveActor).toHaveBeenCalledWith(mockUser);
    expect(service.getAll).toHaveBeenCalledWith(ACTOR);
    expect(result.current.bookings).toEqual([{ id: 'booking-001' }]);
    expect(result.current.actor).toEqual(ACTOR);
    expect(result.current.error).toBeNull();
  });

  it('expone el error de carga y permite reintentar', async () => {
    const failure = { code: 'NETWORK' };
    const service = buildService({
      getAll: vi
        .fn()
        .mockRejectedValueOnce(failure)
        .mockResolvedValue([{ id: 'booking-001' }]),
    });
    const { result } = renderHook(() => useBookings(service));

    await waitFor(() => expect(result.current.error).toBe(failure));
    expect(result.current.bookings).toEqual([]);

    await act(() => result.current.reload());
    expect(result.current.error).toBeNull();
    expect(result.current.bookings).toHaveLength(1);
  });

  it('crea una reserva, avisa del éxito y refresca la lista', async () => {
    const service = buildService();
    const { result } = renderHook(() => useBookings(service));
    await waitFor(() => expect(result.current.isLoading).toBe(false));

    let created;
    await act(async () => {
      created = await result.current.createBooking({ petId: '1' });
    });

    expect(service.create).toHaveBeenCalledWith(ACTOR, { petId: '1' });
    expect(created).toEqual({ id: 'booking-002' });
    expect(result.current.notice).toEqual({ type: 'success', key: 'created' });
    expect(service.getAll).toHaveBeenCalledTimes(2);
    expect(result.current.isSubmitting).toBe(false);
  });

  it('conserva la lista y reporta el error si una operación falla', async () => {
    const failure = { code: 'FORBIDDEN' };
    const service = buildService({
      updateStatus: vi.fn().mockRejectedValue(failure),
    });
    const { result } = renderHook(() => useBookings(service));
    await waitFor(() => expect(result.current.isLoading).toBe(false));

    let outcome;
    await act(async () => {
      outcome = await result.current.cancelBooking('booking-001');
    });

    expect(service.updateStatus).toHaveBeenCalledWith(
      'booking-001',
      'cancelled',
      ACTOR
    );
    expect(outcome).toBeNull();
    expect(result.current.notice).toEqual({ type: 'error', error: failure });
    expect(result.current.bookings).toEqual([{ id: 'booking-001' }]);
    expect(service.getAll).toHaveBeenCalledTimes(1);

    act(() => result.current.dismissNotice());
    expect(result.current.notice).toBeNull();
  });
});
