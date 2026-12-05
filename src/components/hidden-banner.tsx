
import { Pressable, Text, TextInput, View } from 'react-native';

type HiddenMessageProps = {
  onUnhide: () => void;
};

export function HiddenMessageNotice({ onUnhide }: HiddenMessageProps) {
  return (
    <View style={{ padding: 12, backgroundColor: '#292b35', borderRadius: 8 }}>
      <Text style={{ color: '#ffffff' }}>
        You have hidden this message
      </Text>

      <Pressable onPress={onUnhide} style={{ marginTop: 8 }}>
        <Text style={{ color: '#8ab4ff' }}>Unhide</Text>
      </Pressable>
    </View>
  );
}

type HideOlderMessagesProps = {
  userName: string;
  date: string;
  onDateChange: (date: string) => void;
  onHideBeforeDate: () => void;
};

export function HideOlderMessages({
  userName,
  date,
  onDateChange,
  onHideBeforeDate,
}: HideOlderMessagesProps) {
  return (
    <View style={{ padding: 12 }}>
      <Text style={{ color: '#ffffff', fontWeight: '600' }}>
        Hide messages from {userName}
      </Text>

      <Text style={{ color: '#c9c9d1', marginTop: 6 }}>
        Hide all messages from this user sent before:
      </Text>

      <TextInput
        value={date}
        onChangeText={onDateChange}
        placeholder="YYYY-MM-DD"
        placeholderTextColor="#999999"
        style={{
          color: '#ffffff',
          backgroundColor: '#292b35',
          padding: 10,
          borderRadius: 8,
          marginTop: 10,
        }}
      />

      <Pressable onPress={onHideBeforeDate} style={{ marginTop: 10 }}>
        <Text style={{ color: '#8ab4ff' }}>
          Hide older messages
        </Text>
      </Pressable>
    </View>
  );
}
