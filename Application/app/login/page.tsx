import { auth, signIn } from "@/auth";
import { redirect } from "next/navigation";
import { Box, Button, Heading, Text, VStack } from "@chakra-ui/react";

export default async function LoginPage() {
  const session = await auth();
  if (session) {
    redirect("/board");
  }

  return (
    <Box
      minH="70vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      px={4}
    >
      <VStack
        gap={6}
        p={8}
        maxW="md"
        w="full"
        borderWidth="1px"
        borderRadius="xl"
        bg="bg.panel"
        textAlign="center"
      >
        <VStack gap={2}>
          <Heading size="xl">Board Portal</Heading>
          <Text color="fg.muted" fontSize="sm">
            Sign in with an authorized Coding United board account.
          </Text>
        </VStack>

        <form
          style={{ width: "100%" }}
          action={async () => {
            "use server";
            await signIn("github", { redirectTo: "/board" });
          }}
        >
          <Button type="submit" w="full" colorPalette="blue">
            Sign in with GitHub
          </Button>
        </form>
      </VStack>
    </Box>
  );
}