import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, Alert, Platform, ToastAndroid } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const ProfileScreen: React.FC = () => {
  // Use the latest user info. Derive initials from the full name so edits show immediately.
  const rawName = 'Emmanuel Deng Kuot';
  const user = {
    name: rawName,
    email: 'emmanuel.deng@gmail.com',
    initials: rawName
      .split(' ')
      .filter(Boolean)
      .map((n) => n[0])
      .slice(0, 3)
      .join('')
      .toUpperCase(),
  };

  // Default avatar image from assets (if uploaded)
  let defaultAvatar: any = null;
  try {
    // static require; if file exists this will resolve at bundle time
    defaultAvatar = require('../../../assets/icons/profile.png');
  } catch (e) {
    defaultAvatar = null;
  }

  const [avatarSource, setAvatarSource] = useState<any>(defaultAvatar);

  const handleChoosePhoto = async () => {
    try {
      // Try to use react-native-image-picker if it's installed.
      // We use a dynamic require so the app still runs if the native module isn't installed.
      // @ts-ignore
      const { launchImageLibrary } = require('react-native-image-picker');
      launchImageLibrary({ mediaType: 'photo', selectionLimit: 1 }, (response: any) => {
        if (!response) return;
        if (response.didCancel) return;
        const asset = response.assets && response.assets[0];
        if (asset && asset.uri) {
          setAvatarSource({ uri: asset.uri });
        }
      });
    } catch (err) {
      // fallback: alert the user that the picker isn't installed
      Alert.alert(
        'Photo picker not available',
        'Install react-native-image-picker (or similar) to select a photo. Using bundled avatar instead.'
      );
    }
  };

  const navigation: any = useNavigation();

  const goToEdit = () => {
    navigation.navigate('EditProfile');
  };

  const handleRowPress = (key: string) => {
    // try navigate to a matching screen, otherwise show placeholder
    const mapping: Record<string, string> = {
      bookings: 'Bookings',
      payments: 'Payments',
      favorites: 'Favorites',
      notifications: 'Notifications',
      help: 'Help',
      settings: 'AccountSettings',
    };
    const routeName = mapping[key];
    if (routeName) {
      // if the route exists in navigation, navigate; otherwise show alert
      // @ts-ignore
      if (navigation.canGoBack || navigation.navigate) {
        try {
          navigation.navigate(routeName);
          return;
        } catch (e) {
          // fallthrough to alert
        }
      }
    }
    Alert.alert('Not implemented', `${key} screen is not wired yet.`);
  };

  const handleArrowPress = (key: string) => {
    // arrow press mirrors full row press for now
    handleRowPress(key);
  };

  // Use local PNG icons (uploaded to assets/icons) for each settings row
  const settings = [
    { key: 'bookings', label: 'My Bookings', icon: require('../../../assets/icons/bookings.png') },
    { key: 'payments', label: 'Payments', icon: require('../../../assets/icons/payments.png') },
    { key: 'favorites', label: 'Favorites', icon: require('../../../assets/icons/favorites.png') },
    { key: 'notifications', label: 'Notifications', icon: require('../../../assets/icons/notifications.png') },
    { key: 'help', label: 'Help & Support', icon: require('../../../assets/icons/support.png') },
    { key: 'settings', label: 'Account Settings', icon: require('../../../assets/icons/settings.png') },
  ];

  const scrollRef = useRef<ScrollView | null>(null);

  const handleScrollToEnd = () => {
    try {
      // scroll to the bottom
      // @ts-ignore - react-native types for ScrollView ref require a bit of casting
      scrollRef.current?.scrollToEnd({ animated: true });
    } catch (e) {
      // ignore
    }
  };

  const handleScrollToTop = () => {
    try {
      // @ts-ignore
      scrollRef.current?.scrollTo({ y: 0, animated: true });
    } catch (e) {
      // ignore
    }
  };

  const handleLogout = () => {
    Alert.alert('Log out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Log out',
        style: 'destructive',
        onPress: async () => {
          try {
            // Try to clear common auth keys if AsyncStorage is available
            try {
              // dynamic import to avoid hard dependency issues
              // @ts-ignore
              const AsyncStorage = require('@react-native-async-storage/async-storage').default;
              await AsyncStorage.removeItem('authToken');
              await AsyncStorage.removeItem('user');
            } catch (e) {
              // if AsyncStorage is not installed, ignore
            }

            // show a short confirmation toast/fallback, then reset navigation to Welcome screen (root)
            try {
              if (Platform.OS === 'android' && ToastAndroid) {
                ToastAndroid.show('Logged out', ToastAndroid.SHORT);
              } else {
                // fallback for iOS or other platforms
                Alert.alert('Logged out');
              }
            } catch (e) {
              // ignore toast errors
            }
            navigation.reset({ index: 0, routes: [{ name: 'Welcome' }] });
          } catch (err) {
            Alert.alert('Logout failed', String(err));
          }
        },
      },
    ]);
  };

  return (
    <ScrollView
      ref={scrollRef}
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.topSection}>
        <View style={styles.headerRow}>
          <View style={styles.avatarContainer}>
            {/* avatar: press to choose photo (if picker available) */}
            <TouchableOpacity onPress={handleChoosePhoto} activeOpacity={0.8}>
              <View style={styles.avatarInner}>
                {avatarSource ? (
                  <Image source={avatarSource} style={styles.avatarImage} resizeMode="cover" />
                ) : (
                  <Text style={styles.initials}>{user.initials}</Text>
                )}
              </View>
            </TouchableOpacity>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.name}>{user.name}</Text>
            <Text style={styles.email}>{user.email}</Text>
          </View>
          <TouchableOpacity onPress={goToEdit} style={styles.editButton} activeOpacity={0.8}>
            <Text style={styles.editText}>Edit</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>8</Text>
            <Text style={styles.statLabel}>Bookings</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>3</Text>
            <Text style={styles.statLabel}>Upcoming</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>24</Text>
            <Text style={styles.statLabel}>Favorites</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        {settings.map((s) => (
          <TouchableOpacity key={s.key} style={styles.row} activeOpacity={0.7} onPress={() => handleRowPress(s.key)}>
            <View style={styles.rowLeft}>
              <View style={styles.iconBubble}>
                <Image source={s.icon} style={styles.iconImage} resizeMode="contain" />
              </View>
              <Text style={styles.rowLabel}>{s.label}</Text>
            </View>
            <TouchableOpacity onPress={() => handleArrowPress(s.key)} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
              <Image source={require('../../../assets/icons/arrow-right.png')} style={styles.arrowImage} resizeMode="contain" />
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.sectionBottom}>
        <TouchableOpacity style={styles.logoutButton} activeOpacity={0.8} onPress={handleLogout}>
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      </View>
      {/* floating quick-scroll button */}
      <TouchableOpacity
        accessibilityLabel="Scroll down"
        activeOpacity={0.85}
        onPress={handleScrollToEnd}
        style={styles.floatingButton}
      >
        <Ionicons name="chevron-down" size={22} color="#fff" />
      </TouchableOpacity>
      {/* scroll to top button (complementary) */}
      <TouchableOpacity
        accessibilityLabel="Scroll to top"
        activeOpacity={0.85}
        onPress={handleScrollToTop}
        style={styles.topButton}
      >
        <Ionicons name="chevron-up" size={22} color="#fff" />
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F8FA',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  headerRow: {
    flexDirection: 'column',
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 18,
  },
  avatarContainer: {
    marginRight: 0,
  },
  avatarInner: {
    width: 78,
    height: 78,
    borderRadius: 20,
    backgroundColor: '#FFD9C9',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  initials: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FF6B4A',
  },
  avatarImage: {
    width: 78,
    height: 78,
    borderRadius: 18,
  },
  editButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: 'transparent',
    borderRadius: 8,
    alignSelf: 'center',
    marginTop: 8,
  },
  editText: {
    color: '#FF6B4A',
    fontWeight: '700',
  },
  arrowImage: {
    width: 18,
    height: 18,
    tintColor: '#999',
  },
  topSection: {
    backgroundColor: '#FF6B4A',
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    padding: 20,
    paddingBottom: 16,
    marginBottom: 12,
  },
  userInfo: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
    textAlign: 'center',
    marginTop: 12,
  },
  email: {
    fontSize: 13,
    color: '#FFEFE6',
    marginTop: 4,
    textAlign: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#fff',
    marginHorizontal: 6,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 1,
  },
  statNumber: {
    fontSize: 18,
    fontWeight: '700',
    color: '#072A3B',
  },
  statLabel: {
    fontSize: 12,
    color: '#8EA0A8',
    marginTop: 6,
  },
  section: {
    marginTop: 6,
    backgroundColor: 'transparent',
  },
  row: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 1,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBubble: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#FFF2EE',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  iconImage: {
    width: 22,
    height: 22,
  },
  rowLabel: {
    fontSize: 15,
    color: '#16323B',
    fontWeight: '600',
  },
  sectionBottom: {
    marginTop: 8,
    paddingTop: 8,
  },
  logoutButton: {
    backgroundColor: '#FF6B4A',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  logoutText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  floatingButton: {
    position: 'absolute',
    right: 18,
    bottom: 26,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#FF6B4A',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 4,
  },
});

export default ProfileScreen;
