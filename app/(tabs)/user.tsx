import { ScrollView } from 'react-native';
import { Button, Input } from 'react-native-elements';

export default function UserForm() {
  return (
    <ScrollView className="p-4">
      <Input placeholder="User name/Email"/>
      <Input placeholder="Password"/>
      <Button title="Log In"/>
    </ScrollView>
  );
}
