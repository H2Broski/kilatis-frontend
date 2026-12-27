export const reports = [
  [
    "Protect the checkout flow",
    "We check how your site works across agreed browsers and screen sizes.",
    [
      "Forms and sign-in",
      "Cart and checkout",
      "Broken links and responsive layouts",
    ],
    "Cart empties after sign-in",
    "Demo store · Android 14 · Chrome",
    "Checkout shows the selected item.",
    "The cart is empty. The shopper must add the item again.",
    [
      "Add one item as a guest.",
      "Open the cart and select checkout.",
      "Sign in with a test account.",
    ],
  ],
  [
    "Keep everyday tasks working",
    "We check what happens when real-world interruptions get in the way.",
    [
      "Sign-up and onboarding",
      "Device permissions",
      "Offline behavior and recovery",
    ],
    "Draft disappears on reconnect",
    "Demo notes app · Android 14",
    "The note stays visible and syncs when the connection returns.",
    "The app reloads an empty note and the draft is lost.",
    [
      "Open a new note.",
      "Turn off connectivity and enter text.",
      "Reconnect and wait for sync.",
    ],
  ],
  [
    "Keep players progressing",
    "We play through early builds to find issues that stop players from continuing.",
    ["Tutorials and controls", "Level progression", "Save and resume behavior"],
    "Checkpoint fails to save",
    "Demo platformer · Windows 11",
    "Continue starts the player at the checkpoint.",
    "The level restarts and the player loses progress.",
    [
      "Reach the first checkpoint.",
      "Wait for the save icon to disappear.",
      "Quit to the title screen and select Continue.",
    ],
  ],
] as const;
export const products = [
  "Website",
  "Mobile app",
  "Game",
  "Other project",
] as const;
export const routes = [
  [
    [
      "Sign-up and login",
      "Create an account and verify sign-in",
      "Try invalid details and password recovery",
    ],
    [
      "Checkout",
      "Add items, sign in and check cart contents",
      "Try a failed payment and retry in a test environment",
    ],
    [
      "Mobile layout",
      "Check menus and forms on narrow screens",
      "Look for hidden buttons and clipped content",
    ],
  ],
  [
    [
      "First-time setup",
      "Install and complete onboarding",
      "Deny permissions and try again",
    ],
    [
      "Offline recovery",
      "Start a task, disconnect and reconnect",
      "Check for lost or duplicated changes",
    ],
    [
      "App interruptions",
      "Switch apps during an important task",
      "Resume and check that progress is intact",
    ],
  ],
  [
    [
      "Save and resume",
      "Reach a checkpoint and restart the game",
      "Check progress, inventory and player location",
    ],
    [
      "Controls and tutorials",
      "Play through the first level as a new player",
      "Check prompts, inputs and pause behavior",
    ],
    [
      "Level progression",
      "Complete objectives in different orders",
      "Check unlocks and retry after failure",
    ],
  ],
  [
    [
      "First impressions",
      "Try the first task as a new user",
      "Check instructions and error messages",
    ],
    [
      "Core features",
      "Complete the main task from start to finish",
      "Try missing inputs and interrupted actions",
    ],
    [
      "A recent fix",
      "Repeat the steps behind the original bug",
      "Check related features for regressions",
    ],
  ],
] as const;
export const generic = [
  "Help me choose",
  "Walk through the main user journey",
  "Identify where a user could get stuck",
] as const;
