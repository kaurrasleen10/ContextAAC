// presetScenarios.js - Pre-analyzed real-world environments for zero-friction judge testing

export const PRESET_SCENARIOS = [
  {
    id: 'cafeteria',
    title: 'School Cafeteria',
    subtitle: 'Lunch tray with milk, sandwich, apple & noisy dining area',
    icon: '🥪',
    setting: 'School Cafeteria Dining Area',
    description: 'User sitting at a busy lunch table with a tray, milk carton, utensils, and an empty water cup.',
    bgGradient: 'from-amber-500 to-orange-600',
    cards: [
      {
        id: 'c1',
        label: 'Need Water',
        phrase: 'Can I please have some water?',
        emoji: '💧',
        category: 'Need',
        fitzgerald: 'urgent' // Red/Urgent
      },
      {
        id: 'c2',
        label: 'Open Milk',
        phrase: 'Can you help me open my milk carton?',
        emoji: '🥛',
        category: 'Request',
        fitzgerald: 'verbs' // Green/Action
      },
      {
        id: 'c3',
        label: 'Need Napkin',
        phrase: 'Could someone pass me a napkin, please?',
        emoji: '🧻',
        category: 'Request',
        fitzgerald: 'nouns' // Orange/Object
      },
      {
        id: 'c4',
        label: 'Too Noisy',
        phrase: 'It is too loud in here. I feel overwhelmed.',
        emoji: '📢',
        category: 'Feeling',
        fitzgerald: 'feelings' // Blue/Feeling
      },
      {
        id: 'c5',
        label: 'Finished Eating',
        phrase: 'I am all done eating, thank you.',
        emoji: '✅',
        category: 'Social',
        fitzgerald: 'social' // Pink/Social
      },
      {
        id: 'c6',
        label: 'More Food',
        phrase: 'May I have seconds please?',
        emoji: '🍎',
        category: 'Request',
        fitzgerald: 'verbs' // Green/Action
      },
      {
        id: 'c7',
        label: 'Sit Together',
        phrase: 'Can I sit here with you?',
        emoji: '🪑',
        category: 'Social',
        fitzgerald: 'social' // Pink/Social
      },
      {
        id: 'c8',
        label: 'Tastes Good',
        phrase: 'This lunch is really delicious.',
        emoji: '😋',
        category: 'Feeling',
        fitzgerald: 'feelings' // Blue/Feeling
      }
    ]
  },
  {
    id: 'classroom',
    title: 'Classroom Desk',
    subtitle: 'Desk with scissors, workbook, glue stick & whiteboard',
    icon: '✏️',
    setting: 'Elementary/Middle School Classroom',
    description: 'Desk layout during hands-on art/science activity with instructions on the whiteboard.',
    bgGradient: 'from-blue-500 to-indigo-600',
    cards: [
      {
        id: 'cl1',
        label: 'Need Help',
        phrase: 'Teacher, I need help with this step, please.',
        emoji: '🙋‍♂️',
        category: 'Need',
        fitzgerald: 'urgent'
      },
      {
        id: 'cl2',
        label: 'Borrow Scissors',
        phrase: 'May I borrow a pair of scissors?',
        emoji: '✂️',
        category: 'Request',
        fitzgerald: 'nouns'
      },
      {
        id: 'cl3',
        label: 'Repeat Directions',
        phrase: 'Can you please repeat the instructions slowly?',
        emoji: '🔄',
        category: 'Question',
        fitzgerald: 'questions'
      },
      {
        id: 'cl4',
        label: 'Sensory Break',
        phrase: 'I need a short sensory break in the calm corner.',
        emoji: '🧘',
        category: 'Feeling',
        fitzgerald: 'feelings'
      },
      {
        id: 'cl5',
        label: 'Share Work',
        phrase: 'Look at what I made! I want to share.',
        emoji: '🎨',
        category: 'Social',
        fitzgerald: 'social'
      },
      {
        id: 'cl6',
        label: 'All Done',
        phrase: 'I finished my assignment.',
        emoji: '📝',
        category: 'Social',
        fitzgerald: 'social'
      },
      {
        id: 'cl7',
        label: 'Bathroom',
        phrase: 'May I please go to the restroom?',
        emoji: '🚻',
        category: 'Need',
        fitzgerald: 'urgent'
      },
      {
        id: 'cl8',
        label: 'Which Page',
        phrase: 'What page are we working on right now?',
        emoji: '📖',
        category: 'Question',
        fitzgerald: 'questions'
      }
    ]
  },
  {
    id: 'doctor',
    title: 'Doctor & Clinic',
    subtitle: 'Examination room with medical tools & doctor',
    icon: '🩺',
    setting: 'Pediatric Clinic Examination Room',
    description: 'Patient room with examination table, stethoscope, and medical staff.',
    bgGradient: 'from-teal-500 to-emerald-600',
    cards: [
      {
        id: 'd1',
        label: 'Hurts Here',
        phrase: 'It hurts right here where I am pointing.',
        emoji: '🤕',
        category: 'Need',
        fitzgerald: 'urgent'
      },
      {
        id: 'd2',
        label: 'Explain First',
        phrase: 'Please tell me what you will do before you touch me.',
        emoji: '🗣️',
        category: 'Request',
        fitzgerald: 'verbs'
      },
      {
        id: 'd3',
        label: 'Feel Nervous',
        phrase: 'I feel nervous and scared.',
        emoji: '😰',
        category: 'Feeling',
        fitzgerald: 'feelings'
      },
      {
        id: 'd4',
        label: 'Hold Hand',
        phrase: 'Can my mom or dad hold my hand, please?',
        emoji: '🤝',
        category: 'Social',
        fitzgerald: 'social'
      },
      {
        id: 'd5',
        label: 'Need Break',
        phrase: 'Please pause, I need a minute.',
        emoji: '⏸️',
        category: 'Need',
        fitzgerald: 'urgent'
      },
      {
        id: 'd6',
        label: 'Dizzy / Sick',
        phrase: 'My head is spinning and I feel nauseous.',
        emoji: '🤢',
        category: 'Feeling',
        fitzgerald: 'feelings'
      },
      {
        id: 'd7',
        label: 'How Long?',
        phrase: 'How much longer will this appointment take?',
        emoji: '⏱️',
        category: 'Question',
        fitzgerald: 'questions'
      },
      {
        id: 'd8',
        label: 'Thank Doctor',
        phrase: 'Thank you for helping me feel better.',
        emoji: '💙',
        category: 'Social',
        fitzgerald: 'social'
      }
    ]
  },
  {
    id: 'playground',
    title: 'Outdoor Playground',
    subtitle: 'Swings, slide, sandbox, friends & green lawn',
    icon: '🛝',
    setting: 'Community Park & Playground',
    description: 'Outdoor recreational area with children playing on slides and swings.',
    bgGradient: 'from-green-500 to-lime-600',
    cards: [
      {
        id: 'p1',
        label: 'My Turn Swing',
        phrase: 'Can I have a turn on the swings please?',
        emoji: '🎠',
        category: 'Request',
        fitzgerald: 'verbs'
      },
      {
        id: 'p2',
        label: 'Push Higher',
        phrase: 'Can you push me on the swing, please?',
        emoji: '🚀',
        category: 'Request',
        fitzgerald: 'verbs'
      },
      {
        id: 'p3',
        label: 'Play Tag',
        phrase: 'Do you want to play chase or tag with me?',
        emoji: '🏃',
        category: 'Social',
        fitzgerald: 'social'
      },
      {
        id: 'p4',
        label: 'Thirsty',
        phrase: 'I am hot and need some cold water.',
        emoji: '🧃',
        category: 'Need',
        fitzgerald: 'urgent'
      },
      {
        id: 'p5',
        label: 'Rest on Bench',
        phrase: 'I am tired and want to sit on the bench.',
        emoji: '🪑',
        category: 'Feeling',
        fitzgerald: 'feelings'
      },
      {
        id: 'p6',
        label: 'Too Fast',
        phrase: 'Slow down please, this is too fast.',
        emoji: '🛑',
        category: 'Need',
        fitzgerald: 'urgent'
      },
      {
        id: 'p7',
        label: 'Having Fun',
        phrase: 'I am having so much fun with you!',
        emoji: '😄',
        category: 'Feeling',
        fitzgerald: 'feelings'
      },
      {
        id: 'p8',
        label: 'Go Home',
        phrase: 'I am ready to go back home now.',
        emoji: '🏡',
        category: 'Social',
        fitzgerald: 'social'
      }
    ]
  },
  {
    id: 'restaurant',
    title: 'Fast Food & Dining',
    subtitle: 'Ordering counter, menu board, burgers & condiments',
    icon: '🍔',
    setting: 'Fast Casual Restaurant Counter',
    description: 'Ordering counter with digital menu board, drink fountain, and cash register.',
    bgGradient: 'from-red-500 to-rose-600',
    cards: [
      {
        id: 'r1',
        label: 'Order Burger',
        phrase: 'I would like a cheeseburger with fries, please.',
        emoji: '🍔',
        category: 'Request',
        fitzgerald: 'nouns'
      },
      {
        id: 'r2',
        label: 'No Onions',
        phrase: 'Please do not put onions on my food.',
        emoji: '🧅',
        category: 'Request',
        fitzgerald: 'verbs'
      },
      {
        id: 'r3',
        label: 'Extra Ketchup',
        phrase: 'May I please have extra ketchup packets?',
        emoji: '🥫',
        category: 'Request',
        fitzgerald: 'nouns'
      },
      {
        id: 'r4',
        label: 'Where Restroom',
        phrase: 'Excuse me, where is the customer restroom?',
        emoji: '🚻',
        category: 'Question',
        fitzgerald: 'questions'
      },
      {
        id: 'r5',
        label: 'To-Go Box',
        phrase: 'Can we please have a to-go box for leftovers?',
        emoji: '📦',
        category: 'Request',
        fitzgerald: 'nouns'
      },
      {
        id: 'r6',
        label: 'Too Spicy',
        phrase: 'This food is too spicy for me.',
        emoji: '🌶️',
        category: 'Feeling',
        fitzgerald: 'feelings'
      },
      {
        id: 'r7',
        label: 'The Check',
        phrase: 'We are ready for the check, thank you.',
        emoji: '💳',
        category: 'Social',
        fitzgerald: 'social'
      },
      {
        id: 'r8',
        label: 'Thank You',
        phrase: 'Thank you for the delicious meal and great service!',
        emoji: '🙏',
        category: 'Social',
        fitzgerald: 'social'
      }
    ]
  },
  {
    id: 'bedtime',
    title: 'Home & Bedtime',
    subtitle: 'Calm bedroom, weighted blanket, book & night lamp',
    icon: '🛏️',
    setting: 'Cozy Bedroom at Night',
    description: 'Quiet room with dim lighting, soft pillows, and a nightstand.',
    bgGradient: 'from-purple-600 to-indigo-800',
    cards: [
      {
        id: 'b1',
        label: 'Turn Off Lights',
        phrase: 'Please turn off the lights.',
        emoji: '💡',
        category: 'Request',
        fitzgerald: 'verbs'
      },
      {
        id: 'b2',
        label: 'Read Story',
        phrase: 'Will you please read me a bedtime story?',
        emoji: '📚',
        category: 'Request',
        fitzgerald: 'verbs'
      },
      {
        id: 'b3',
        label: 'Weighted Blanket',
        phrase: 'I would like my weighted blanket, please.',
        emoji: '🛌',
        category: 'Need',
        fitzgerald: 'nouns'
      },
      {
        id: 'b4',
        label: 'Too Warm',
        phrase: 'I feel too hot, can we turn on the fan?',
        emoji: '🌡️',
        category: 'Feeling',
        fitzgerald: 'feelings'
      },
      {
        id: 'b5',
        label: 'Need Water',
        phrase: 'Can I have a cup of water by my bed?',
        emoji: '🥤',
        category: 'Need',
        fitzgerald: 'urgent'
      },
      {
        id: 'b6',
        label: 'Want Hug',
        phrase: 'Can I have a hug before sleep?',
        emoji: '🤗',
        category: 'Social',
        fitzgerald: 'social'
      },
      {
        id: 'b7',
        label: 'Lower Music',
        phrase: 'Please lower the sound volume.',
        emoji: '🔇',
        category: 'Request',
        fitzgerald: 'verbs'
      },
      {
        id: 'b8',
        label: 'Goodnight',
        phrase: 'Goodnight, sweet dreams. I love you.',
        emoji: '🌙',
        category: 'Social',
        fitzgerald: 'social'
      }
    ]
  }
];

// Persistent core vocabulary (standard Fitzgerald key)
export const CORE_VOCABULARY = [
  { id: 'core-yes', label: 'Yes', phrase: 'Yes.', emoji: '👍', fitzgerald: 'social', category: 'Social' },
  { id: 'core-no', label: 'No', phrase: 'No, thank you.', emoji: '👎', fitzgerald: 'social', category: 'Social' },
  { id: 'core-help', label: 'Help', phrase: 'I need help, please.', emoji: '🆘', fitzgerald: 'urgent', category: 'Need' },
  { id: 'core-stop', label: 'Stop', phrase: 'Please stop.', emoji: '🛑', fitzgerald: 'urgent', category: 'Need' },
  { id: 'core-want', label: 'I Want', phrase: 'I want', emoji: '👉', fitzgerald: 'people', category: 'Core' },
  { id: 'core-more', label: 'More', phrase: 'More, please.', emoji: '➕', fitzgerald: 'verbs', category: 'Core' },
  { id: 'core-please', label: 'Please', phrase: 'Please.', emoji: '🙏', fitzgerald: 'social', category: 'Social' },
  { id: 'core-thanks', label: 'Thank You', phrase: 'Thank you very much.', emoji: '💖', fitzgerald: 'social', category: 'Social' },
  { id: 'core-restroom', label: 'Restroom', phrase: 'I need to use the restroom.', emoji: '🚻', fitzgerald: 'urgent', category: 'Need' },
  { id: 'core-break', label: 'Break', phrase: 'I need a break.', emoji: '⏸️', fitzgerald: 'feelings', category: 'Need' }
];
