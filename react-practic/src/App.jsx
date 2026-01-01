import React from 'react'
import CakeContiner from './components/CakeContiner'
import store from './redux/store'
import { Provider } from 'react-redux'
import HooksCakeContiner from './components/HooksCakeContiner'
import IceCreamContiner from './components/IceCreamContiner'
import NewCakeContiner from './components/NewCakeContiner'
import ItemContiner from './components/ItemContiner'
import UserContiner from './components/userContiner'


function App() {
  return (
    <Provider store={store}>

    <div>
      <UserContiner />
      {/* <ItemContiner cake/>
      <ItemContiner />

      <HooksCakeContiner />
      <CakeContiner />
      <IceCreamContiner />
      <NewCakeContiner />  */}
    </div>
    </Provider>
  )
}

export default App
