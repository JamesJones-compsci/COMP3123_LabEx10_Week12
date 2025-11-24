import { createStore } from 'redux';
import rootReducer from './reducers';

// Create Redux store
const store = createStore(
  rootReducer,
  // Optional DevTools support
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);

// Subscribe: log the state whenever it changes
store.subscribe(() => {
  console.log('Store updated. New state:', store.getState());
});

export default store;
