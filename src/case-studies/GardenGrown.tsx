import { Block, Boxes, Figure, List, Stack } from '../components/blocks'

export const GardenGrownDetails = () => (
  <>
    <Block title="Designed for one thumb">
      <Boxes
        items={[
          { title: 'One hand only', text: 'Every control is large and sits in the bottom half of the screen, within thumb reach. Haptics confirm actions without needing a close look.' },
          { title: 'No fail states', text: 'No timers, scores or streaks. An unwatered plant simply waits; nothing ever dies.' },
          { title: 'Growth while you’re away', text: 'Each stage’s timer starts when the plant is watered and the timestamp is saved, so no background process is needed.' },
          { title: 'Store what, not how', text: 'A placed item saves only its id and grid cell. Art and size come from the app’s catalog, so art can change without migrating saves.' },
        ]}
      />
    </Block>

    <Block title="From flow to mockup" intro="I mapped the user flow and the Firestore collections first, then designed the screens before building them.">
      <div className="figures">
        <Figure span={7} src="/assets/gg-userflow.webp" width={1200} height={613} alt="Garden Grown user flow diagram" caption="User flow" />
        <Figure span={5} src="/assets/gg-schema.webp" width={600} height={403} alt="Firestore collection schema" caption="Firestore collections" />
        <Figure span={8} src="/assets/gg-onb-mock.webp" width={1200} height={800} alt="Onboarding screen mockup on a phone" caption="Onboarding mockup" />
        <Figure span={4} src="/assets/gg-dash-mock.webp" width={1200} height={1800} alt="Dashboard screen mockup on a phone" caption="Dashboard mockup" />
      </div>
    </Block>

    <Block title="The hard parts">
      <List
        items={[
          'Zooming scaled positions but not sizes, which broke drops.',
          'Drags had to stay smooth while Firestore saved in the background.',
          'Plant growth came later, and existing plants couldn’t be allowed to revert to seeds.',
        ]}
      />
    </Block>

    <Block title="734 automated tests">
      <Boxes
        items={[
          { big: '734', text: 'Jest tests: unit, integration, regression and end-to-end journeys. They run without a device, emulator or Firebase project.' },
          { big: '420', text: 'of them cover the grid placement system, the most bug-prone part of the app, so old bugs can’t come back with new features.' },
        ]}
      />
    </Block>

    <Stack
      rows={[
        ['React Native, Expo', 'One codebase for Android and iOS'],
        ['TypeScript', 'A typed garden model: catalog entries and placed items'],
        ['Expo Router', 'File-based navigation and the auth gate'],
        ['NativeWind', 'Tailwind-style styling for the soft, rounded UI'],
        ['Reanimated, Gesture Handler', 'Drag and drop, snapping and pinch to zoom'],
        ['Firebase Auth', 'Sign-up, login and a persisted session'],
        ['Cloud Firestore', 'Saved gardens and user profiles'],
        ['Firebase Storage', 'Profile photos, one fixed path per user'],
        ['Jest', 'Unit, integration, regression and end-to-end tests'],
      ]}
    />
  </>
)
