import { auth, signOut } from "@/auth";
import { Box, Button, Heading, HStack, Text, VStack } from "@chakra-ui/react";

export default async function BoardPage() {
  const session = await auth();

  return (
    <Box maxW="5xl" mx="auto" py={10} px={6}>
      <HStack justify="space-between" mb={8}>
        <VStack align="start" gap={1}>
          <Heading size="2xl">Board Dashboard</Heading>
          <Text color="fg.muted">
            Signed in as {session?.user?.name ?? session?.user?.email}
          </Text>
        </VStack>

        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/" });
          }}
        >
          <Button type="submit" variant="outline" size="sm">
            Sign Out
          </Button>
        </form>
      </HStack>

      {/* Add board-only cards, links, or tools here */}
    </Box>
  );
}