// Path: tabs/App.js
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import DashboardSiswa from '../components/DashboardSiswa'; // Mengimpor DashboardSiswa
import PemasukanScreen from './tabungan/PemasukanScreen'; // Mengimpor PemasukanScreen
import PengeluaranScreen from './tabungan/PengeluaranScreen'; // Mengimpor PengeluaranScreen
import TabunganScreen from './tabungan/TabunganScreen'; // Mengimpor TabunganScreen

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="DashboardSiswa">
        <Stack.Screen name="DashboardSiswa" component={DashboardSiswa} />
        <Stack.Screen name="Tabungan" component={TabunganScreen} />
        <Stack.Screen name="Pemasukan" component={PemasukanScreen} />
        <Stack.Screen name="Pengeluaran" component={PengeluaranScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}