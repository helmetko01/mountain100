/**
 * 애플리케이션 전역 상태 관리 스토어 (Observer 패턴)
 */

const initialState = {
  theme: localStorage.getItem('alpine100-theme') || 'light',
  filters: {
    search: '',
    difficulty: 'all',
    region: 'all',
    theme: 'all'
  },
  selectedMountainId: null,
  lightboxIndex: null,
  simulator: {
    baseTemp: 15,
    altitude: 1708,
    windSpeed: 6
  }
};

class Store {
  constructor(init) {
    this.state = structuredClone(init);
    this.listeners = new Set();
  }

  getState() {
    return this.state;
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  setState(updater) {
    const next = typeof updater === 'function' ? updater(this.state) : updater;
    this.state = { ...this.state, ...next };
    this.listeners.forEach((fn) => fn(this.state));
  }

  setFilter(key, value) {
    this.setState((prev) => ({
      filters: { ...prev.filters, [key]: value }
    }));
  }

  resetFilters() {
    this.setState({
      filters: { search: '', difficulty: 'all', region: 'all', theme: 'all' }
    });
  }

  setTheme(theme) {
    localStorage.setItem('alpine100-theme', theme);
    this.setState({ theme });
  }

  setSimulator(partial) {
    this.setState((prev) => ({
      simulator: { ...prev.simulator, ...partial }
    }));
  }
}

export const store = new Store(initialState);
