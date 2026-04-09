import React, { useState } from 'react';
import { View, TextInput, Button, Text } from 'react-native';

export default function PengeluaranScreen() {
  const [jumlah, setJumlah] = useState('');
  const [keterangan, setKeterangan] = useState('');
  const [message, setMessage] = useState('');

  const handlePengeluaran = async () => {
    if (!jumlah || !keterangan) {
      setMessage('Mohon isi semua field');
      return;
    }

    try {
      const response = await fetch('http://localhost:3000/pengeluaran', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          jumlah_keluar: parseFloat(jumlah),
          keterangan,
        }),
      });

      if (response.ok) {
        setMessage('Pengeluaran berhasil ditambahkan');
      } else {
        setMessage('Error: Gagal menambah pengeluaran');
      }
    } catch (error) {
      setMessage('Error: Tidak dapat menghubungi server');
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Pengeluaran Tabungan</Text>
      <TextInput
        placeholder="Jumlah Pengeluaran"
        value={jumlah}
        onChangeText={setJumlah}
        keyboardType="numeric"
        style={{ borderBottomWidth: 1, marginBottom: 10, width: 200 }}
      />
      <TextInput
        placeholder="Keterangan"
        value={keterangan}
        onChangeText={setKeterangan}
        style={{ borderBottomWidth: 1, marginBottom: 10, width: 200 }}
      />
      <Button title="Tambah Pengeluaran" onPress={handlePengeluaran} />
      {message && <Text>{message}</Text>}
    </View>
  );
}