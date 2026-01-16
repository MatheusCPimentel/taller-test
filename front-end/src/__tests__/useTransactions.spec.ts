import { renderHook, waitFor, act } from "@testing-library/react";
import { useTransactions } from "../hooks/useTransactions";

const mockFetch = jest.fn() as jest.MockedFunction<typeof fetch>;
globalThis.fetch = mockFetch;

describe("useTransactions", () => {
  beforeEach(() => {
    mockFetch.mockClear();
  });

  it("should post a new transaction", async () => {
    const mockTransactions = [{ amount: 100, description: "Test Transaction" }];

    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockTransactions,
    } as Response);

    const { result } = renderHook(() => useTransactions());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    await act(async () => {
      await result.current.postTransaction({
        amount: 100,
        description: "Test Transaction",
      });
    });

    await waitFor(() => {
      expect(result.current.transactions).toEqual(mockTransactions);
    });

    expect(result.current.transactions).toEqual(mockTransactions);
  });
});
