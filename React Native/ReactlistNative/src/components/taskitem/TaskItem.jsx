import { Text, View } from "react-native-web"
import { TaskItemStyles} from "./TaskItemStyles"


export const TaskItem = () => {
    return (
        <View style={TeskItemStyles.cardBox}>
            <Text>Test Item Component</Text>
        </View>
    )
}