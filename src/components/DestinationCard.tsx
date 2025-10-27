import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  ImageSourcePropType,
} from 'react-native';

import type {Destination} from '../data/destinations';

type Props = {
  item: Destination;
  onPress: () => void;
};

const DestinationCard: React.FC<Props> = ({item, onPress}) => {
  const [favorited, setFavorited] = useState(false);

  const imageSource: ImageSourcePropType =
    typeof item.image === 'string' ? {uri: item.image} : item.image;

  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.9} onPress={onPress}>
      <Image source={imageSource} style={styles.image} resizeMode="cover" />
      <View style={styles.overlay} />

      <TouchableOpacity
        style={styles.heartBtn}
        onPress={() => setFavorited((p) => !p)}
        hitSlop={{top: 10, left: 10, right: 10, bottom: 10}}
      >
        <Text style={styles.heart}>{favorited ? '❤️' : '🤍'}</Text>
      </TouchableOpacity>

      <View style={styles.infoContainer}>
        <View style={styles.locationRow}>
          <Text style={styles.pin}>📍</Text>
          <Text style={styles.country}>{item.country}</Text>
        </View>

        <View style={styles.titleRow}>
          <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
          <Text style={styles.price}>Rp {item.price.toLocaleString('id-ID')}</Text>
        </View>

        <Text style={styles.rating}>⭐ {item.rating}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    height: 220,
    borderRadius: 18,
    marginBottom: 16,
    overflow: 'hidden',
    backgroundColor: '#eee',
  },
  image: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  heartBtn: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.28)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heart: {
    fontSize: 16,
  },
  infoContainer: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: 12,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  pin: {fontSize: 14, marginRight: 6, color: '#fff'},
  country: {color: '#fff', fontWeight: '600'},
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {color: '#fff', fontSize: 16, fontWeight: '700', flex: 1},
  price: {color: '#fff', fontWeight: '700', marginLeft: 10},
  rating: {color: '#fff', marginTop: 6, fontWeight: '600'},
});

export default DestinationCard;
