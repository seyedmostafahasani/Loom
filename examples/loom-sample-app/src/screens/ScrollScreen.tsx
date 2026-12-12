import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {useScrollSource} from 'react-native-loom';
import {ScreenFrame} from '../ScreenFrame';
import {useTheme} from '../theme';

const HERO = 220;

export default function ScrollScreen({onBack}: {onBack: () => void}) {
  const theme = useTheme();
  const scroll = useScrollSource();

  return (
    <ScreenFrame
      title="Scroll values"
      intro="The banner's opacity, position and size follow the scroll offset natively, in the same frame, without JavaScript or a render."
      onBack={onBack}>
      <View style={styles.root}>
        <ScrollView onScroll={scroll} contentContainerStyle={{paddingTop: HERO}}>
          {Array.from({length: 30}, (_, i) => (
            <View key={i} style={[styles.row, {borderBottomColor: theme.border}]}>
              <Text style={[styles.rowText, {color: theme.text}]}>Row {i + 1}</Text>
            </View>
          ))}
        </ScrollView>
        <View
          pointerEvents="none"
          style={[
            styles.hero,
            {
              backgroundColor: theme.accent,
              opacity: scroll.y.interpolate([0, HERO], [1, 0]),
              transform: [
                {translateY: scroll.y.multiply(-0.5).clamp(-HERO, 0)},
                {scale: scroll.y.interpolate([-120, 0], [1.25, 1])},
              ],
            },
          ]}>
          <Text style={styles.heroText}>Scroll me</Text>
        </View>
      </View>
    </ScreenFrame>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1, overflow: 'hidden'},
  hero: {
    position: 'absolute',
    top: 0,
    left: 20,
    right: 20,
    height: HERO - 20,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroText: {color: '#fff', fontSize: 26, fontWeight: '700'},
  row: {paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: StyleSheet.hairlineWidth},
  rowText: {fontSize: 16},
});
