import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image, Alert, ScrollView } from 'react-native';

// Simple edit profile screen: change name, email and avatar; on Save it posts to a configurable endpoint.
const UPLOAD_URL = 'https://example.com/api/profile/upload'; // replace with your backend

const EditProfileScreen: React.FC = () => {
  const [name, setName] = useState('Emmanuel Deng Kuot');
  const [email, setEmail] = useState('emmanuel.deng@gmail.com');
  const [avatar, setAvatar] = useState<any>(null);

  const choosePhoto = async () => {
    try {
      // dynamic require so app doesn't crash if the library isn't installed
      // @ts-ignore
      const { launchImageLibrary } = require('react-native-image-picker');
      launchImageLibrary({ mediaType: 'photo', selectionLimit: 1 }, (resp: any) => {
        if (!resp) return;
        if (resp.didCancel) return;
        const asset = resp.assets && resp.assets[0];
        if (asset && asset.uri) setAvatar({ uri: asset.uri });
      });
    } catch (err) {
      Alert.alert('Picker not available', 'Install react-native-image-picker to choose a photo.');
    }
  };

  const handleSave = async () => {
    try {
      const form = new FormData();
      form.append('name', name);
      form.append('email', email);
      if (avatar && avatar.uri) {
        // Upload as file
        form.append('avatar', {
          uri: avatar.uri,
          name: 'avatar.jpg',
          type: 'image/jpeg',
        } as any);
      }

      const res = await fetch(UPLOAD_URL, {
        method: 'POST',
        body: form,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (!res.ok) throw new Error('Upload failed');
      Alert.alert('Saved', 'Profile updated successfully (server responded).');
    } catch (e) {
      Alert.alert('Save failed', String(e));
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Edit Profile</Text>

      <TouchableOpacity style={styles.avatarWrap} onPress={choosePhoto} activeOpacity={0.8}>
        {avatar ? (
          <Image source={avatar} style={styles.avatar} />
        ) : (
          <View style={styles.avatarPlaceholder}>
            <Text style={styles.avatarInitials}>EDK</Text>
          </View>
        )}
        <Text style={styles.changeText}>Change photo</Text>
      </TouchableOpacity>

      <View style={styles.field}>
        <Text style={styles.label}>Full name</Text>
        <TextInput value={name} onChangeText={setName} style={styles.input} />
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Email</Text>
        <TextInput value={email} onChangeText={setEmail} style={styles.input} keyboardType="email-address" />
      </View>

      <TouchableOpacity style={styles.saveButton} onPress={handleSave} activeOpacity={0.85}>
        <Text style={styles.saveText}>Save Changes</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F6F8FA' },
  content: { padding: 20, paddingBottom: 40 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 18, color: '#072A3B' },
  avatarWrap: { alignItems: 'center', marginBottom: 18 },
  avatar: { width: 120, height: 120, borderRadius: 18, backgroundColor: '#eee' },
  avatarPlaceholder: { width: 120, height: 120, borderRadius: 18, backgroundColor: '#FFD9C9', alignItems: 'center', justifyContent: 'center' },
  avatarInitials: { fontSize: 32, fontWeight: '700', color: '#FF6B4A' },
  changeText: { marginTop: 8, color: '#667882' },
  field: { marginBottom: 12 },
  label: { fontSize: 13, color: '#667882', marginBottom: 6 },
  input: { backgroundColor: '#fff', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10 },
  saveButton: { backgroundColor: '#FF6B4A', paddingVertical: 14, borderRadius: 12, alignItems: 'center', marginTop: 12 },
  saveText: { color: '#fff', fontWeight: '700' },
});

export default EditProfileScreen;
