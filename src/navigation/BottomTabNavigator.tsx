import React from 'react';
import { createBottomTabNavigator, BottomTabNavigationOptions } from '@react-navigation/bottom-tabs';
import { Text, View, StyleSheet, Image } from 'react-native';
// Using local PNG icons from assets/icons
import type { RouteProp } from '@react-navigation/native';
import HomeScreen from '../screens/main/HomeScreen';
import TicketsScreen from '../screens/main/TicketsScreen';
import ProfileScreen from '../screens/main/ProfileScreen';

type RootTabParamList = {
  Home: undefined;
  Tickets: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

// Simple Explore and Profile screens
const ExploreScreen = () => (
  <View style={styles.center}>
    <Text style={styles.text}>Explore</Text>
    <Text style={styles.subtext}>Discover destinations</Text>
  </View>
);

// `ProfileScreen` is imported from src/screens/main/ProfileScreen

const BottomTabNavigator = () => {
  return (
    <Tab.Navigator id={undefined}
      screenOptions={({ route }: { route: RouteProp<RootTabParamList, keyof RootTabParamList> }): BottomTabNavigationOptions => ({
        headerShown: false,
  tabBarActiveTintColor: '#FFFFFF',
  tabBarInactiveTintColor: '#999',
  tabBarHideOnKeyboard: false,
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: false,
        tabBarIcon: ({ focused, color, size }: { focused: boolean; color: string; size: number }) => {
          // Use PNG icons that live in assets/icons. The folder currently contains
          // home.png, profile.png and ticket.png (we use ticket.png for Tickets).
          let source: any = null;
          if (route.name === 'Home') {
            source = require('../../assets/icons/home.png');
          } else if (route.name === 'Tickets') {
            // The icons folder has 'ticket.png' which we use for the Tickets tab.
            source = require('../../assets/icons/ticket.png');
          } else if (route.name === 'Profile') {
            source = require('../../assets/icons/profile.png');
          }

          // per-route icon sizing so different artwork aligns visually
          let iconStyle: any = [styles.tabIconImage, { tintColor: focused ? '#fff' : '#999' }];
          let circleStyle: any = [styles.iconCircle, { backgroundColor: focused ? '#FF6B4A' : 'transparent' }];
          if (route.name === 'Tickets') {
            // slightly larger for the ticket icon
            iconStyle = [{ width: 26, height: 26, tintColor: focused ? '#fff' : '#999' }];
            // nudge the tickets icon slightly lower than the other icons
            circleStyle.push({ width: 52, height: 52, borderRadius: 26, transform: [{ translateY: 19 }] });
          } else if (route.name === 'Profile') {
            // profile icon is often round; make inner icon a bit smaller but larger than before
            iconStyle = [{ width: 22, height: 22, tintColor: focused ? '#fff' : '#999' }];
            circleStyle.push({ width: 44, height: 44, borderRadius: 22 });
          }

          return (
            <View style={styles.iconWithLabel}>
              {/* circular background when focused */}
              <View style={circleStyle}>
                {source ? (
                  <Image
                    source={source}
                    style={iconStyle}
                    resizeMode="contain"
                  />
                ) : (
                  <View style={[styles.fallbackDot, { backgroundColor: focused ? '#FF6B4A' : '#999' }]} />
                )}
              </View>
            </View>
          );
        },
      })}
    >
  <Tab.Screen name="Home" component={HomeScreen} />
  <Tab.Screen name="Tickets" component={TicketsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  subtext: {
    fontSize: 16,
    color: '#888',
  },
  tabBar: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 16,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#062033',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 5,
    borderTopWidth: 0,
    paddingVertical: 0,
    alignItems: 'stretch',
    justifyContent: 'flex-start',
  },
  iconWithLabel: {
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    paddingTop: 0,
    flex: 0,
  },
  tabIconImage: {
    width: 24,
    height: 24,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 0,
    // nudge so the circle visually sits slightly lower in the bar across devices
    transform: [{ translateY: 15 }],
  },
  fallbackDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    marginBottom: 2,
  },
  iconLabel: {
    fontSize: 12,
    marginTop: 2,
    textAlign: 'center',
    paddingHorizontal: 4,
  },
});

export default BottomTabNavigator;
