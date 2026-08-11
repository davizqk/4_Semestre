import { Text, View } from "react-native-web"
import { TaskListStyles} from "./TaskListStyles"


export const TaskList = () => {
    return (
        <View style={TaskListStyles.cardBox}>
            <Text>Test Item Component</Text>
        </View>
    )
}