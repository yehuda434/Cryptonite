import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Coin, CoinDetails } from '../types';

interface CoinsState {
  coins: Coin[];
  selectedCoinIds: string[];
  searchQuery: string;
  coinDetailsCache: { [id: string]: CoinDetails };
  activeTab: 'home' | 'reports' | 'ai' | 'about';
  limitDialogOpenFor: Coin | null; // Stores the 6th coin that triggered the limit dialog
  openaiApiKey: string;
  loading: boolean;
  error: string | null;
}

const loadSelectedCoins = (): string[] => {
  try {
    const saved = localStorage.getItem('cryptonite_selected_coins');
    return saved ? JSON.parse(saved) : [];
  } catch (e) {
    console.error('Failed to load selected coins', e);
    return [];
  }
};

const saveSelectedCoins = (ids: string[]) => {
  try {
    localStorage.setItem('cryptonite_selected_coins', JSON.stringify(ids));
  } catch (e) {
    console.error('Failed to save selected coins', e);
  }
};

const loadApiKey = (): string => {
  try {
    return localStorage.getItem('cryptonite_openai_api_key') || '';
  } catch {
    return '';
  }
};

const saveApiKey = (key: string) => {
  try {
    localStorage.setItem('cryptonite_openai_api_key', key);
  } catch {}
};

const initialState: CoinsState = {
  coins: [],
  selectedCoinIds: loadSelectedCoins(),
  searchQuery: '',
  coinDetailsCache: {},
  activeTab: 'home',
  limitDialogOpenFor: null,
  openaiApiKey: loadApiKey(),
  loading: false,
  error: null,
};

export const coinsSlice = createSlice({
  name: 'coins',
  initialState,
  reducers: {
    setCoins: (state, action: PayloadAction<Coin[]>) => {
      state.coins = action.payload;
      state.loading = false;
      state.error = null;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.loading = false;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      // If user typing and not on home page, switch to home page automatically
      if (state.activeTab !== 'home' && action.payload.trim() !== '') {
        state.activeTab = 'home';
      }
    },
    setActiveTab: (state, action: PayloadAction<'home' | 'reports' | 'ai' | 'about'>) => {
      state.activeTab = action.payload;
    },
    toggleCoinSelection: (state, action: PayloadAction<Coin>) => {
      const coin = action.payload;
      const index = state.selectedCoinIds.indexOf(coin.id);
      
      if (index > -1) {
        // Deselect
        state.selectedCoinIds.splice(index, 1);
        saveSelectedCoins(state.selectedCoinIds);
      } else {
        // Select
        if (state.selectedCoinIds.length < 5) {
          state.selectedCoinIds.push(coin.id);
          saveSelectedCoins(state.selectedCoinIds);
        } else {
          // Trigger the 5-coin limit dialog
          state.limitDialogOpenFor = coin;
        }
      }
    },
    replaceSelectedCoin: (state, action: PayloadAction<{ toRemoveId: string; toAddId: string }>) => {
      const { toRemoveId, toAddId } = action.payload;
      state.selectedCoinIds = state.selectedCoinIds.filter(id => id !== toRemoveId);
      state.selectedCoinIds.push(toAddId);
      saveSelectedCoins(state.selectedCoinIds);
      state.limitDialogOpenFor = null;
    },
    closeLimitDialog: (state) => {
      state.limitDialogOpenFor = null;
    },
    cacheCoinDetails: (state, action: PayloadAction<CoinDetails>) => {
      state.coinDetailsCache[action.payload.id] = action.payload;
    },
    setOpenaiApiKey: (state, action: PayloadAction<string>) => {
      state.openaiApiKey = action.payload;
      saveApiKey(action.payload);
    },
  },
});

export const {
  setCoins,
  setLoading,
  setError,
  setSearchQuery,
  setActiveTab,
  toggleCoinSelection,
  replaceSelectedCoin,
  closeLimitDialog,
  cacheCoinDetails,
  setOpenaiApiKey,
} = coinsSlice.actions;

export default coinsSlice.reducer;
