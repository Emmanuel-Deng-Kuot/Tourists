App-specific notes (Navigation and data)

- React Navigation structure:
  - Stack Navigator in `App.tsx` with screens: `Welcome`, `HomeTabs`, `DestinationDetail`.
  - `HomeTabs` is a Bottom Tab Navigator implemented in `src/navigation/BottomTabNavigator.tsx` with tabs: `Home`, `Explore`, `Profile`.

- Destination data is local: `src/data/destinations.ts` (array of objects). Each destination has this shape:

  - id: number
  - title: string
  - country: string
  - image: require(...) or string uri
  - rating: number
  - price: number (numeric price per pax)
  - description?: string
  - coordinates?: { lat: number; lng: number }

- Reusable component: `src/components/DestinationCard.tsx` — used on the Home screen to render cards.

- Navigation params to the Detail screen (`DestinationDetail`) are passed as flattened params (not refetched). Example:

  - navigation.navigate('DestinationDetail', { id, title, country, image, rating, price, description, coordinates })

See `src/screens/main/HomeScreen.tsx` and `src/screens/main/DestinationDetailScreen.tsx` for implementation details.
