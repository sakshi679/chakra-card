import { Box, Image, Text, Heading } from "@chakra-ui/react";

function CardComponent() {
  return (
    <Box
      maxW="sm"
      borderWidth="1px"
      borderRadius="lg"
      overflow="hidden"
      boxShadow="lg"
      p={4}
      bg="white"
      _hover={{ transform: "scale(1.05)", transition: "0.3s" }}
    >
      <Heading size="md" mb={3} textAlign="center" color="teal.500">
        My Beautiful Card
      </Heading>
      <Image
        src="https://via.placeholder.com/150"
        alt="Card Image"
        mx="auto"
        borderRadius="md"
      />
      <Text mt={3} textAlign="center" color="gray.600">
        This is a description of the card using Chakra UI. It’s responsive and
        looks amazing!
      </Text>
    </Box>
  );
}

export default CardComponent;
