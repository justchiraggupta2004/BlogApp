import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { store, persistor } from './redux/store.js'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'
import ThemeProvider from './components/ThemeProvider.jsx'
import { validateSession } from './components/SessionValidator.jsx';
// import { signoutSuccess } from './redux/user/userSlice.js';
// import { useDispatch} from 'react-redux';

// const dispatch = useDispatch();
validateSession(store.dispatch);
// window.addEventListener('beforeunload', () => {
//     store.dispatch(signoutSuccess());
// });
// checkSession();
createRoot(document.getElementById('root')).render(
  // <PersistGate persistor={persistor}> 
    <Provider store={store}>
      <ThemeProvider>
      <App />
      </ThemeProvider>
    </Provider>
  //  </PersistGate>
)
