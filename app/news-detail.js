import { Heading, Text, Center, Box, Image } from "@gluestack-ui/themed";
import { Header } from "../components";
import { useLocalSearchParams } from "expo-router";
import { ScrollView } from "react-native";

const NewsDetail = () => {
  const params = useLocalSearchParams();

  const { image, date, title, content } = params || {};

  return (
    <>
      <Header title={"News"} withBack={true} />
      <ScrollView>
        <Box padding="$4">
          {image ? (
            <Box mb="$4">
              <Image
                source={{ uri: image }}
                w="$full"
                h="$64"
                alt="News Image"
                resizeMode="cover"
              />
            </Box>
          ) : null}

          {date ? (
            <Text fontSize="$xs" color="$textLight300" mb="$2">
              {date}
            </Text>
          ) : null}

          {title ? (
            <Heading fontSize="$lg" mb="$3">
              {title}
            </Heading>
          ) : null}

          {content ? (
            <Text fontSize="$sm" lineHeight={22}>
              {content}
            </Text>
          ) : (
            <Center>
              <Text color="$muted600">No content available</Text>
            </Center>
          )}
        </Box>
      </ScrollView>
    </>
  );
};

export default NewsDetail;

