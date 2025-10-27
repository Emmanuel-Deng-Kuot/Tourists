import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  Image,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const { width } = Dimensions.get('window');

const TicketsScreen = ({ navigation }: any) => {
  const [selectedDate, setSelectedDate] = useState(22);
  const [selectedTab, setSelectedTab] = useState('Hotel');
    const [showBackFallback, setShowBackFallback] = useState(false);

  const dates = [
    { day: 'S', date: 22 },
    { day: 'M', date: 23 },
    { day: 'T', date: 24 },
    { day: 'W', date: 25 },
    { day: 'T', date: 26 },
    { day: 'F', date: 27 },
    { day: 'S', date: 28 },
  ];

  const tabs = ['Hotel', 'Aircraft', 'Villa', 'Attraction'];

  const flights = [
    {
      id: 1,
      from: 'NL',
      to: 'IDN',
      fromCity: 'Amsterdam',
      toCity: 'Jakarta',
      departTime: '5:30pm',
      arriveTime: '3:30am',
      departDate: 'Mon, 23 Jun',
      arriveDate: 'Tue, 24 Jun',
      price: '$1,700',
    },
    {
      id: 2,
      from: 'NL',
      to: 'IDN',
      fromCity: 'Amsterdam',
      toCity: 'Jakarta',
      departTime: '5:30pm',
      arriveTime: '3:30am',
      departDate: 'Mon, 23 Jun',
      arriveDate: 'Tue, 24 Jun',
      price: '$1,650',
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          {!showBackFallback ? (
            <Image
              source={require('../../../assets/icons/left-arrow.png')}
              style={styles.backIconImage}
              resizeMode="contain"
              onError={() => setShowBackFallback(true)}
            />
          ) : (
            <Ionicons name="arrow-back" size={22} color="#222" />
          )}
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Tickets</Text>
        <TouchableOpacity>
          <Text style={styles.menuIcon}>⋮</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        {/* Current Source */}
        <View style={styles.sourceContainer}>
          <Text style={styles.sourceLabel}>Current locations</Text>
          <Text style={styles.sourceValue}>Netherlands ▼</Text>
        </View>

        {/* Tabs */}
        <View style={styles.tabsContainer}>
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[
                styles.tab,
                selectedTab === tab && styles.tabActive,
              ]}
              onPress={() => setSelectedTab(tab)}
            >
              <Text
                style={[
                  styles.tabText,
                  selectedTab === tab && styles.tabTextActive,
                ]}
              >
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Calendar */}
        <View style={styles.calendarContainer}>
          <View style={styles.calendarHeader}>
            <Text style={styles.calendarMonth}>June, 2025 ▼</Text>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.datesScroll}
          >
            {dates.map((item) => (
              <TouchableOpacity
                key={item.date}
                style={[
                  styles.dateItem,
                  selectedDate === item.date && styles.dateItemActive,
                ]}
                onPress={() => setSelectedDate(item.date)}
              >
                <Text
                  style={[
                    styles.dateDay,
                    selectedDate === item.date && styles.dateDayActive,
                  ]}
                >
                  {item.day}
                </Text>
                <Text
                  style={[
                    styles.dateNumber,
                    selectedDate === item.date && styles.dateNumberActive,
                  ]}
                >
                  {item.date}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Tickets Found */}
        <Text style={styles.ticketsFound}>4 Tickets Found</Text>

        {/* Flight Cards */}
        {flights.map((flight) => (
          <View key={flight.id} style={styles.flightCardOuter}>
            <View style={styles.leftAccent}>
              <Text style={styles.leftAccentLabel}>AIRLINES</Text>
              <View style={styles.planeBadge}>
                <Text style={styles.planeBadgeIcon}>✈</Text>
              </View>
            </View>

            <View style={styles.flightCardContent}>
              <View style={styles.flightRoute}>
                {/* From */}
                <View style={styles.flightPointLeft}>
                  <Text style={styles.countryCodeTextLarge}>{flight.from}</Text>
                  <Text style={styles.cityNameSmall}>{flight.fromCity}</Text>
                </View>

                {/* Plane Icon */}
                <View style={styles.planeCenter}>
                  <Text style={styles.planeIconLarge}>✈️</Text>
                </View>

                {/* To */}
                <View style={styles.flightPointRight}>
                  <Text style={styles.countryCodeTextLarge}>{flight.to}</Text>
                  <Text style={styles.cityNameSmall}>{flight.toCity}</Text>
                </View>
              </View>

              {/* Flight Details */}
              <View style={styles.flightDetails}>
                <View>
                  <Text style={styles.flightTime}>{flight.departTime}</Text>
                  <Text style={styles.flightDate}>{flight.departDate}</Text>
                </View>
                <View style={styles.flightDuration} />
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={styles.flightTime}>{flight.arriveTime}</Text>
                  <Text style={styles.flightDate}>{flight.arriveDate}</Text>
                </View>
              </View>

              <View style={styles.priceRow}>
                <Text style={styles.price}>{flight.price}</Text>
              </View>
            </View>
          </View>
        ))}

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FBF7F0',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
  },
  backIcon: {
    fontSize: 22,
    color: '#222',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#222',
    position: 'absolute',
    left: 0,
    right: 0,
    textAlign: 'center',
    top: 56,
  },
  menuIcon: {
    fontSize: 22,
    color: '#222',
  },
  sourceContainer: {
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  backButton: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIconImage: {
    width: 20,
    height: 20,
    tintColor: '#222',
  },
  sourceLabel: {
    fontSize: 12,
    color: '#9A9386',
    marginBottom: 6,
  },
  sourceValue: {
    fontSize: 22,
    fontWeight: '700',
    color: '#222',
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 10,
    marginBottom: 18,
    paddingLeft: 20,
    alignItems: 'center',
  },
  tab: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 24,
    backgroundColor: '#F2EFE6',
    marginRight: 12,
  },
  tabActive: {
    backgroundColor: '#FF6B4A',
  },
  tabText: {
    fontSize: 14,
    color: '#6E6A63',
    fontWeight: '800',
  },
  tabTextActive: {
    color: '#fff',
    fontWeight: '800',
  },
  calendarContainer: {
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  calendarHeader: {
    marginBottom: 12,
  },
  calendarMonth: {
    fontSize: 16,
    fontWeight: '700',
    color: '#222',
  },
  datesContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    gap: 10,
  },
  datesScroll: {
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  dateItem: {
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 14,
    width: 64,
    backgroundColor: '#F2EFE6',
    marginRight: 14,
  },
  dateItemActive: {
    backgroundColor: '#FF6B4A',
  },
  dateDay: {
    fontSize: 12,
    color: '#8F8578',
    marginBottom: 6,
  },
  dateDayActive: {
    color: '#fff',
  },
  dateNumber: {
    fontSize: 16,
    fontWeight: '700',
    color: '#222',
  },
  dateNumberActive: {
    color: '#fff',
  },
  ticketsFound: {
    fontSize: 16,
    fontWeight: '700',
    color: '#222',
    paddingHorizontal: 20,
    marginBottom: 12,
  },

  /* New card layout */
  flightCardOuter: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginBottom: 18,
    borderRadius: 20,
    backgroundColor: 'transparent',
    overflow: 'hidden',
  },
  leftAccent: {
    width: 72,
    backgroundColor: '#FF6B4A',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 18,
    paddingHorizontal: 6,
    borderTopLeftRadius: 20,
    borderBottomLeftRadius: 20,
  },
  leftAccentLabel: {
    transform: [{ rotate: '-90deg' }],
    color: '#fff',
    fontSize: 12,
    letterSpacing: 1,
    fontWeight: '700',
    marginBottom: 14,
  },
  planeBadge: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#0E2230',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 14,
  },
  planeBadgeIcon: {
    color: '#fff',
    fontSize: 16,
  },
  flightCardContent: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
    borderTopRightRadius: 20,
    borderBottomRightRadius: 20,
    justifyContent: 'center',
  },
  flightRoute: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  flightPointLeft: {
    flex: 1,
  },
  flightPointRight: {
    flex: 1,
    alignItems: 'flex-end',
  },
  countryCodeTextLarge: {
    fontSize: 28,
    fontWeight: '800',
    color: '#222',
  },
  cityNameSmall: {
    fontSize: 12,
    color: '#8F8578',
    marginTop: 6,
  },
  planeCenter: {
    width: 50,
    alignItems: 'center',
  },
  planeIconLarge: {
    fontSize: 20,
  },
  flightDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  flightTime: {
    fontSize: 14,
    fontWeight: '700',
    color: '#222',
  },
  flightDate: {
    fontSize: 12,
    color: '#8F8578',
    marginTop: 4,
  },
  flightDuration: {
    flex: 1,
    height: 1,
    backgroundColor: '#EAE6DE',
    marginHorizontal: 12,
  },
  priceRow: {
    marginTop: 8,
    alignItems: 'flex-start',
  },
  price: {
    fontSize: 18,
    fontWeight: '800',
    color: '#222',
  },
});

export default TicketsScreen;
