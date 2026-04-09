import React, { useState } from 'react';
import { View, TextInput, Button, Text } from 'react-native';

export default function PemasukanScreen() {
  const [jumlah, setJumlah] = useState('');
  const [keterangan, setKeterangan] = useState('');
  const [message, setMessage] = useState('');

  const handlePemasukan = async () => {
    if (!jumlah || !keterangan) {
      setMessage('Mohon isi semua field');
      return;
    }

    try {
      const response = await fetch('http://localhost:3000/pemasukan', {
        method: 'POST',  // HTTP method
        headers: {
          'Content-Type': 'application/json',  // Mengirim data dalam format JSON
        },
        body: JSON.stringify({
          jumlah_masuk: parseFloat(jumlah),
          keterangan,
        }),  // Data yang dikirim ke backend
      });

      if (response.ok) {
        setMessage('Pemasukan berhasil ditambahkan');
      } else {
        setMessage('Error: Gagal menambah pemasukan');
      }
    } catch (error) {
      setMessage('Error: Tidak dapat menghubungi server');
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Pemasukan Tabungan</Text>
      <TextInput
        placeholder="Jumlah Pemasukan"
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
      <Button title="Tambah Pemasukan" onPress={handlePemasukan} />
      {message && <Text>{message}</Text>}
    </View>
  );
}