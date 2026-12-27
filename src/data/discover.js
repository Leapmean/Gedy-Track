import Clay from "../asset/ActivityImg/clay.jpg";
import Flower from "../asset/ActivityImg/flower.jpg";
import Painting from "../asset/ActivityImg/paint2.jpg";
import Decluttering from "../asset/ActivityImg/decluttering.jpg";
import Reading from "../asset/ActivityImg/reading.jpg";
import Detox from "../asset/ActivityImg/no-phone.jpg";
import Note from "../asset/ActivityImg/note-journal.jpg";
import Clean from "../asset/ActivityImg/cozyroom.jpg";
import Crochet from "../asset/ActivityImg/Crochet.jpg";
import Photograph from "../asset/ActivityImg/photograph.jpg";
import Candle from "../asset/ActivityImg/candlemaker.jpg";
import DiyCraft from "../asset/ActivityImg/clay2.jpg";
import Sketch from "../asset/ActivityImg/painting.jpg";
import WaterColor from "../asset/ActivityImg/pait.jpg";
import Gardening from "../asset/ActivityImg/Gardening.jpg";
import Hiking from "../asset/ActivityImg/Hiking.jpg";
import Cycling from "../asset/ActivityImg/Cycling.jpg";
import OutPhotograph from "../asset/ActivityImg/outphotograph.jpg";
import OutSketch from "../asset/ActivityImg/outSketch.jpg";
import Planting from "../asset/ActivityImg/Planting.jpg";
import Bird from "../asset/ActivityImg/Bird.jpg";
import Beach from "../asset/ActivityImg/beach.jpg";
import Picnic from "../asset/ActivityImg/picnic.jpg";
import Meditating from "../asset/ActivityImg/meditating.jpg";
import Strach from "../asset/ActivityImg/Strach.jpg";
import Yoga from "../asset/ActivityImg/Yoga.jpg";
import Selfcare from "../asset/ActivityImg/selfcare.jpg";
import Dance from "../asset/ActivityImg/Dance.jpg";
import MindfulWalk from "../asset/ActivityImg/MindfulWalk.jpg";
import Breath from "../asset/ActivityImg/breath.jpg";
import Baking from "../asset/ActivityImg/Baking.jpg";
import Pasta from "../asset/ActivityImg/Pasta.jpg";
import Cookie from "../asset/ActivityImg/cookie.jpg";
import Healthymeal from "../asset/ActivityImg/heathymeal.jpg";
import Smoothie from "../asset/ActivityImg/smoothie.jpg";
import Pizza from "../asset/ActivityImg/pizza.jpg";
import SeasonMarket from "../asset/ActivityImg/MarketCooking.jpg";
import Guitar from "../asset/ActivityImg/guitar.jpg";
import Coding from "../asset/ActivityImg/coding.jpg";
import Language from "../asset/ActivityImg/Language.jpg";
import Chess from "../asset/ActivityImg/chess.jpg";
import Callig from "../asset/ActivityImg/callig.jpg";

export const activityCategories = [
    "All Activities",
    "Creativity",
    "Outdoor",
    "Wellness",
    "Food & Cooking",
    "Learning",
    "Reading & Lifestyle"
];

// Each activity has its own information for the detail page.
export const activities = [

  // ================= CREATIVITY (9) =================
  {
    id: "clayImg",
    title: "Clay Crafting",
    category: "Creativity",
    minutes: 120,
    pace: "Gentle",
    text: "Shape, mold, and create your own unique clay artwork.",
    description: "Discover the relaxing art of clay crafting. Learn to shape and mold clay into small decorative pieces, bowls, or sculptures while enjoying a creative break.",
    benefits: ["Develop creativity", "Improve hand coordination", "Reduce everyday stress"],
    materials: ["Air-dry clay", "Rolling pin", "Sculpting tools", "Water"],
    steps: ["Prepare and soften your clay.", "Shape it into your preferred design.", "Add small details using sculpting tools.", "Allow your creation to dry."],
    image: Clay,
    alt: "Hands shaping clay artwork",
    des: " Clay crafting is a slow, hands-on way to turn a quiet afternoon into something you can hold. Working with air-dry clay, you will press, roll and shape a small piece of your own, such as a trinket dish, a tiny bowl or a simple sculpture. There is no wheel, no kiln and no pressure to make it perfect, so the whole session stays relaxed.Start by kneading the clay until it feels soft and warm in your palms. Roll it out to an even thickness, then cut, pinch or coil it into the shape you have in mind. Sculpting tools help with fine lines, textures and patterns, and a little water on your fingertip smooths cracks and joins pieces together. Most people find that the repetitive motions make time pass gently, and small imperfections give the finished piece its charm.Give yourself about two hours, including a short pause to step back and look at what you have made. Cover your table with paper or a mat, because clay and water can get messy. Let the piece dry slowly, away from direct heat, for a day or two before painting or sealing it. You will end the session with a handmade keepsake and a calmer mind."
  },
  {
    id: "flower-design",
    title: "Flower Design Session",
    category: "Creativity",
    minutes: 90,
    pace: "Gentle",
    text: "Arrange beautiful flowers into your own floral design.",
    description: "Explore flower arranging by combining different colors, shapes, and textures to create a beautiful floral arrangement.",
    benefits: ["Express creativity", "Learn color combinations", "Enjoy a calming activity"],
    materials: ["Fresh flowers", "Vase", "Scissors", "Floral tape"],
    steps: ["Choose flowers with complementary colors.", "Trim the stems.", "Arrange larger flowers first.", "Fill empty spaces with smaller flowers."],
    image: Flower,
    alt: "Beautiful floral arrangement",
    des: "Flower design is the art of arranging blooms so that color, shape and texture work together. In this session you will build your own arrangement from fresh flowers and greenery, and the only goal is to make something that feels lovely to you. It is a gentle activity that rewards slowing down and looking closely.Begin by laying out your flowers and choosing a simple palette, perhaps two or three colors with some green to soften them. Trim each stem at an angle and remove any leaves that would sit below the water line. Place the larger, focal flowers first, then add smaller blooms and foliage to fill the gaps. Turn the vase as you work so the arrangement looks balanced from every side. Floral tape across the top of the vase can form a simple grid that keeps stems in place.Take your time and trust your eye. Odd numbers of stems often look natural, and mixing heights adds movement. When you finish, place the vase somewhere you will see it every day. Change the water every day or two, and your flowers will stay fresh longer, giving you a small reminder of the afternoon you spent making them."
  },
  {
    id: "painting",
    title: "Painting Session",
    category: "Creativity",
    minutes: 75,
    pace: "Gentle",
    text: "Express yourself through colors and brushstrokes.",
    description: "Spend time experimenting with colors and painting techniques. Create an artwork that reflects your mood and imagination.",
    benefits: ["Encourage self-expression", "Improve concentration", "Relax your mind"],
    materials: ["Canvas or paper", "Paint", "Brushes", "Water cup"],
    steps: ["Prepare your painting space.", "Choose your colors.", "Sketch a simple idea.", "Paint and experiment with different strokes."],
    image: Painting,
    alt: "Painting with colorful art supplies",
    des: "Painting is a chance to put your mood onto paper without worrying about the result. In this session you will play with color and brushstrokes and let your imagination lead. You do not need training or a clear plan, only a little curiosity and a space where you can spread out.Prepare your table with a cloth, a cup of water, your paints and brushes. Choose a small palette of three or four colors that feel right for the day, then sketch a loose idea in pencil, such as a landscape, a pattern or simply shapes that please you. Begin with light washes and build up darker colors slowly. Try different strokes, wide and soft, short and dotted, or long and flowing, and notice how each one changes the feeling of the picture. If something looks different from what you imagined, keep going, because unplanned areas are often the most interesting.Let the painting dry fully before you judge it, and look at it again the next day with fresh eyes. Sign and date it if you like. Many people enjoy keeping these small pieces together, so you can see how your style and confidence slowly grow with each session."
  },
  {
    id: "crochet",
    title: "Cozy Crochet",
    category: "Creativity",
    minutes: 60,
    pace: "Gentle",
    text: "Learn simple crochet stitches and create something cozy.",
    description: "Explore the basics of crochet and turn yarn into handmade accessories such as coasters, scarves, or small decorations.",
    benefits: ["Improve patience", "Develop fine motor skills", "Create handmade items"],
    materials: ["Yarn", "Crochet hook", "Scissors", "Stitch marker"],
    steps: ["Choose yarn and a suitable hook.", "Learn how to make a slip knot.", "Practice chain stitches.", "Create a small crochet project."],
    image: Crochet,
    alt: "Cozy crochet yarn and handmade project",
    des: "Crochet turns a ball of yarn and a single hook into something soft and useful, one small loop at a time. This session introduces the basics so you can finish a tiny project, such as a coaster or a short practice strip, and understand how the stitches connect. The steady rhythm is calming, and the progress is easy to see.Choose a smooth, medium-weight yarn in a light color, because it makes stitches easier to read, and pick a hook that suits the yarn label. Learn the slip knot first, then practice the chain stitch until your loops feel even. From there, try single crochet by working back along your chain. It is normal for early rows to look uneven or tight. Relax your grip, keep the yarn flowing through your fingers and count your stitches at the end of every row. A stitch marker helps you find the edge.Do not worry about unraveling your work, because it is part of learning and costs nothing but a few minutes. Once your first square is done, you can turn it into a coaster or keep it as a reminder of your first stitches. With a little regular practice, scarves, hats and cozy blankets are within reach.",
  },
  {
    id: "golden-photography",
    title: "Golden Hour Photography",
    category: "Creativity",
    minutes: 45,
    pace: "Gentle",
    text: "Capture warm sunlight and beautiful natural textures.",
    description: "Practice photography during the golden hour. Experiment with natural lighting, shadows, and composition to capture beautiful everyday moments.",
    benefits: ["Improve observation", "Learn photography basics", "Develop creative vision"],
    materials: ["Camera or smartphone", "Photography inspiration"],
    steps: ["Find an outdoor location.", "Observe the direction of sunlight.", "Experiment with different angles.", "Capture your favorite moments."],
    image: Photograph,
    alt: "Camera capturing warm golden hour light",
    des: "Golden hour is the short window after sunrise or before sunset when light turns warm, soft and low. Photographers love it because colors glow, shadows stretch and ordinary scenes look special. In this activity you will take a camera or your phone outside and practice noticing how light changes the way things look.Check the sunset time and head out about forty-five minutes beforehand. Walk slowly and pay attention to where the light falls: on the edge of a leaf, along a wall, through a window or across water. Try placing the sun behind your subject for a soft glowing outline, or turn your back to it for even, warm color. Move closer to capture texture, crouch down for a different angle and wait a moment when the light shifts. Take several versions of the same scene so you can compare them later.You do not need expensive equipment, only patience and curiosity. Keep an eye on traffic and uneven ground while you look through the lens, and stay in safe, well-lit places. When you get home, choose your three favorite images and think about why they work. That small reflection will sharpen your eye for the next walk."
  },
  {
    id: "candle-making",
    title: "DIY Candle Making",
    category: "Creativity",
    minutes: 90,
    pace: "Moderate",
    text: "Create personalized candles with your favorite scents.",
    description: "Learn the basics of candle making and design a personalized candle using wax, fragrance, and decorative containers.",
    benefits: ["Explore DIY creativity", "Learn a new craft", "Make personalized decorations"],
    materials: ["Candle wax", "Wick", "Heat-safe container", "Candle fragrance"],
    steps: ["Prepare your container and wick.", "Melt the wax using a suitable double boiler.", "Add candle fragrance according to instructions.", "Pour carefully and allow the candle to cool."],
    image: Candle,
    alt: "Handmade scented candles",
    des: "Candle making lets you create something both useful and beautiful, with a scent and look chosen by you. In this session you will melt wax, add fragrance and pour it into a heat-safe container to make a candle you can burn or give as a gift. It takes a little care, but the steps are simple and satisfying.Begin by preparing your container and fixing the wick in the center, using a holder or a small piece of tape so it stays upright. Melt the wax gently in a double boiler, never directly over a flame, and keep the heat low and steady. Remove it from the heat, stir in fragrance following the amount on the product label and pour slowly into the container. Let the candle cool undisturbed so the surface sets evenly, then trim the wick before the first burn.Safety matters here. Melted wax is very hot, so protect your table, keep children and pets away and never leave heating wax unattended. Use only wax and fragrance made for candles. Allow a full day for the candle to cure before lighting it. Once it is ready, burn it on a stable surface and never leave it burning when you are out of the room."
  },
  {
    id: "sketching",
    title: "Everyday Sketching",
    category: "Creativity",
    minutes: 40,
    pace: "Gentle",
    text: "Turn everyday objects into simple pencil drawings.",
    description: "Practice observing ordinary objects and translating their shapes, shadows, and details into simple sketches.",
    benefits: ["Improve observation", "Practice drawing skills", "Build confidence"],
    materials: ["Sketchbook", "Pencils", "Eraser"],
    steps: ["Choose an everyday object.", "Observe its basic shapes.", "Sketch the outline.", "Add shadows and details."],
    image: Sketch,
    alt: "Pencil sketches in a sketchbook",
    des: "Everyday sketching is about learning to see the ordinary things around you in a new way. Instead of drawing something grand, you will pick a simple object, such as a mug, a plant or a pair of shoes, and capture it in pencil. It is a short, low-pressure practice that builds observation skills and confidence at the same time.Set the object where the light creates clear shadows, then look at it for a full minute before you draw anything. Notice its basic shapes: circles, rectangles and curves. Sketch these shapes lightly first, and then adjust the proportions until they feel right. Add the outline, then look for the darkest areas and shade them gradually. Use the side of the pencil for soft tones and the tip for crisp edges. Do not rush to erase, because earlier lines often give a sketch a lively, honest look.It helps to make several quick drawings rather than one careful one. Try drawing the same object from different angles or setting a five-minute timer for each sketch. Over time you will see your lines become steadier. Keep your sketches in one notebook, and you will have a charming record of the small things that filled your days."
  },
  {
    id: "diy-crafts",
    title: "Weekend DIY Crafts",
    category: "Creativity",
    minutes: 60,
    pace: "Moderate",
    text: "Transform simple materials into creative decorations.",
    description: "Reuse everyday materials to create useful or decorative handmade items for your room.",
    benefits: ["Encourage resourcefulness", "Practice problem-solving", "Create unique decorations"],
    materials: ["Cardboard", "Glue", "Scissors", "Decorative paper"],
    steps: ["Choose a simple craft idea.", "Collect reusable materials.", "Plan your design.", "Assemble and decorate your creation."],
    image: DiyCraft,
    alt: "Creative handmade DIY decorations",
    des: "Weekend DIY crafts invite you to look at everyday materials with fresh eyes. Cardboard boxes, scraps of paper and leftover jars can become decorations, organizers or small gifts with a little imagination. This session is about making something handmade for your space while giving ordinary items a second life.Start by gathering reusable materials and choosing a simple idea, such as a decorated pencil holder, a paper garland or a framed collage. Sketch your plan and measure before you cut so the pieces fit together. Use glue sparingly and let each layer set before adding the next. Decorative paper, fabric scraps or paint can add color and personality. If your first attempt does not look as planned, adjust it and keep building, because small changes can lead to a design you like even more.Scissors and craft knives can be sharp, so cut away from your body on a protected surface and keep your workspace tidy. Work near a window if you can, and play music that suits your mood. When you finish, place your creation where you will see it daily. Seeing something you made yourself is a quiet and lasting reward"
  },
  {
    id: "watercolor",
    title: "Botanical Watercolor",
    category: "Creativity",
    minutes: 60,
    pace: "Gentle",
    text: "Paint flowers and leaves with soft watercolor colors.",
    description: "Explore watercolor painting by using flowers and leaves as inspiration. Experiment with blending and layering colors.",
    benefits: ["Develop artistic skills", "Practice patience", "Connect with nature"],
    materials: ["Watercolor paints", "Watercolor paper", "Brushes", "Water"],
    steps: ["Choose a botanical reference.", "Lightly sketch the shapes.", "Apply light watercolor layers.", "Add details after the layers dry."],
    image: WaterColor,
    alt: "Botanical watercolor painting",
    des: "Botanical watercolor combines two gentle pleasures: looking closely at plants and painting with light, flowing color. In this session you will choose a leaf, flower or fern as your subject and paint it with soft layers. Watercolor is forgiving in its own way, because blended edges and surprising blooms of pigment give every painting a natural, airy feel.Place your plant where the light is soft and study its shape for a minute or two. Lightly sketch the outline in pencil, keeping lines faint. Wet your brush and apply a pale wash of color, such as sage green or warm ochre. While the paint is still damp, add a darker tone near the veins and edges and watch the colors blend. Let the first layer dry before adding finer details, since waiting prevents muddy colors. More water creates softness, while less water gives sharper control.Do not worry about copying the plant exactly. Simplifying shapes often makes a lovelier painting. Try painting three small leaves rather than one large page if you want to stay relaxed. When it is dry, write the date in the corner. Over time a collection of these small studies becomes a gentle record of the seasons."
  },

  // ================= OUTDOOR (9) =================
  {
    id: "herb-gardening",
    title: "Morning Herb Gardening",
    category: "Outdoor",
    minutes: 45,
    pace: "Gentle",
    text: "Grow fresh herbs and enjoy a peaceful morning.",
    description: "Start a small herb garden at home. Learn how to prepare soil, plant seeds, and care for herbs such as basil and mint.",
    benefits: ["Learn gardening skills", "Spend time outdoors", "Grow useful plants"],
    materials: ["Plant pots", "Potting soil", "Herb seeds", "Watering can"],
    steps: ["Prepare pots with soil.", "Plant your herb seeds.", "Water gently.", "Place the pots where they receive suitable sunlight."],
    image: Gardening,
    alt: "Planting herbs in small garden pots",
    des: "A small herb garden brings freshness and a little calm to your mornings. In this activity you will set up a few pots with herbs such as basil, mint or parsley, and learn the simple steps of planting and early care. It works on a windowsill, a balcony or a patio, so even a small space is enough.Choose pots with drainage holes and fill them with potting soil, leaving a little space below the rim. Sow seeds or place seedlings following the package instructions, and cover them lightly with soil. Water gently so the soil is moist but not soaked. Place your pots where they receive several hours of sunlight, and label each one with the herb and the date. Mint spreads quickly, so give it a pot of its own. Check the soil each morning with a fingertip and water when the top feels dry.Within a week or two you may see the first small sprouts, which is always a delightful moment. Once the plants are established, pick leaves regularly to encourage fuller growth. Fresh herbs can brighten salads, teas and soups. Wash your hands after handling soil, and if you have pets, check that your chosen herbs are safe for them before placing pots within reach."
  },
  {
    id: "forest-hiking",
    title: "Sunrise Forest Hiking",
    category: "Outdoor",
    minutes: 120,
    pace: "Moderate",
    text: "Explore peaceful forest trails surrounded by nature.",
    description: "Take a refreshing hike through a suitable forest trail. Observe the environment and enjoy the peaceful atmosphere.",
    benefits: ["Improve physical fitness", "Explore nature", "Refresh your mind"],
    materials: ["Comfortable shoes", "Water bottle", "Small backpack", "Phone"],
    steps: ["Choose a safe and suitable trail.", "Prepare water and essentials.", "Follow the marked path.", "Take breaks and enjoy the scenery."],
    image: Hiking,
    alt: "Hiking along a green forest trail",
    des: "A sunrise hike lets you meet the forest as it wakes up. The air is cool, the light is soft and the trails are usually quiet, which makes the whole experience feel peaceful. This activity is about walking at a steady pace, noticing your surroundings and enjoying time away from screens.Choose a marked trail that matches your fitness and can be finished in about two hours. Check the weather and trail conditions, tell someone your plan and carry water, a snack and a charged phone in a small backpack. Wear comfortable shoes with good grip. Start slowly to warm up, then settle into a rhythm that allows you to talk comfortably. Pause now and then to listen to birds, feel the breeze and look up through the canopy. Turn back at the halfway point of your time so that you finish before you get tired.Stay on the marked path and take any rubbish home with you so the forest stays beautiful for others. If the weather changes or you feel unwell, it is always fine to turn around. Hiking with a friend is safer and often more fun. Afterward, rest, drink water and take a moment to remember the best part of the walk."
  },
  {
    id: "cycling",
    title: "Countryside Cycling",
    category: "Outdoor",
    minutes: 75,
    pace: "Moderate",
    text: "Ride along scenic paths at a relaxing pace.",
    description: "Enjoy a cycling trip through a quiet and safe route. Explore nearby scenery while building your cycling confidence.",
    benefits: ["Improve stamina", "Explore new places", "Enjoy fresh air"],
    materials: ["Bicycle", "Helmet", "Water bottle", "Basic repair kit"],
    steps: ["Check your bicycle.", "Choose a safe cycling route.", "Wear your helmet.", "Ride at a comfortable pace."],
    image: Cycling,
    alt: "Bicycle on a peaceful countryside road",
    des: "Countryside cycling is a relaxed way to explore quiet roads and enjoy fresh air. There is no goal for speed or distance. The aim is to ride at a comfortable pace, notice the scenery and let the gentle movement clear your head. A simple route and a calm mood are all you need.Before you set off, check your bicycle: brakes, tire pressure, chain and lights if you will ride near dusk. Put on a well-fitted helmet and carry water, a small snack and a basic repair kit. Choose a route with little traffic or a dedicated path, and tell someone where you are going. Ride slowly at first, and keep to a pace where you could chat easily. Stop whenever something catches your eye, such as a field, a tree-lined lane or a view of the hills.Follow local traffic rules, give way to people walking and stay alert around vehicles. If you feel tired, turn back, because this ride is not a race. Cycling regularly can slowly build stamina and confidence, and each outing makes the next one easier. When you get home, stretch gently and jot down one thing you noticed along the way."
  },
  {
    id: "bird-watching",
    title: "Bird Watching",
    category: "Outdoor",
    minutes: 45,
    pace: "Gentle",
    text: "Discover local birds and observe their natural behavior.",
    description: "Spend time observing birds in a park or garden. Notice their colors, sounds, and movements.",
    benefits: ["Improve observation", "Learn about wildlife", "Practice mindfulness"],
    materials: ["Notebook", "Pen", "Binoculars (optional)"],
    steps: ["Find a quiet outdoor location.", "Observe birds from a distance.", "Record their appearance and sounds.", "Research the species you noticed."],
    image: Bird,
    alt: "Bird resting on a tree branch",
    des: "Bird watching is a quiet activity that teaches you to slow down and listen. All you need is a park, a garden or a balcony with a view of some trees. Over a short session you will begin to notice colors, songs and small behaviors that usually pass unnoticed.Pick a spot where you can sit comfortably and stay still. Early morning or late afternoon is often best, because birds are most active then. Keep your movements slow and your voice low. Use binoculars if you have them, or simply watch with your eyes. Write down what you see: size, colors, beak shape, how it moves and what sounds it makes. Even rough notes or small sketches are useful. Later, compare your observations with a field guide or a trusted app to find out which species you saw.Do not be discouraged if few birds appear at first. Patience is part of the practice, and the longer you sit the more you will notice. Keep a respectful distance and never disturb nests or feed wild birds without guidance. Many people find that bird watching becomes a lasting habit that makes every walk more interesting."
  },
  {
    id: "nature-photo",
    title: "Nature Photography Walk",
    category: "Outdoor",
    minutes: 60,
    pace: "Gentle",
    text: "Find interesting details in the natural world.",
    description: "Take a walk and photograph interesting plants, insects, trees, and landscapes around you.",
    benefits: ["Develop creativity", "Notice small details", "Enjoy outdoor exploration"],
    materials: ["Smartphone or camera", "Comfortable shoes"],
    steps: ["Choose a nearby park or garden.", "Look for interesting natural details.", "Experiment with close-up shots.", "Select your favorite photographs."],
    image: OutPhotograph,
    alt: "Nature photography in a green garden",
    des: "A nature photography walk helps you discover small beauty close to home. Instead of searching for dramatic landscapes, you will look for details: the pattern of a leaf, dew on a spider web, bark texture or a bee on a flower. Your phone or camera becomes a tool for noticing.Choose a nearby park, garden or quiet path and walk slowly. When something catches your eye, stop and look from several angles. Get close for texture, step back for context and crouch for a different view. Pay attention to light, since soft morning or evening light flatters most subjects, while bright midday sun can create harsh shadows. Tap your phone screen to focus, and try shooting the same subject a few times with small changes. Keep an eye on your steps so you stay safe on uneven ground.Respect nature as you work. Stay on paths, avoid picking plants and do not disturb insects or animals for a better picture. When you return home, review your photos and choose your favorites. Consider printing one or setting it as your phone background. This practice gently trains your eye and makes every future walk feel richer."
  },
  {
    id: "picnic",
    title: "Relaxing Picnic Day",
    category: "Outdoor",
    minutes: 90,
    pace: "Gentle",
    text: "Enjoy good food and a peaceful outdoor break.",
    description: "Plan a simple picnic in a suitable park or garden and take time to relax away from your usual routine.",
    benefits: ["Spend quality time", "Enjoy the outdoors", "Reduce daily stress"],
    materials: ["Picnic mat", "Snacks", "Water", "Reusable containers"],
    steps: ["Choose a suitable picnic location.", "Prepare simple food and drinks.", "Bring a mat and reusable containers.", "Relax and clean up afterward."],
    image: Picnic,
    alt: "Outdoor picnic with food and a blanket",
    des: "A picnic turns an ordinary meal into a small outing. By taking your food outdoors, you give yourself permission to slow down, enjoy the open air and step away from your usual routine. It can be a quiet solo break or a relaxed gathering with friends or family.Choose a park or garden with some shade and a flat place to sit. Keep the food simple and easy to eat, such as sandwiches, fruit, nuts and something sweet to share. Pack it in reusable containers, and bring a mat or blanket, water and a small bag for rubbish. Check the weather beforehand and bring a light layer or sunscreen as needed. Keep perishable food cool, and do not leave it in the sun for long.Once you arrive, put your phone aside if you can and enjoy the surroundings. Read, chat, play a card game or watch clouds drift by. There is no schedule. Before you leave, collect everything you brought and leave the spot as clean as you found it. A good picnic takes little planning, yet it often becomes one of the most memorable parts of the week."
  },
  {
    id: "beach-walk",
    title: "Peaceful Beach Walk",
    category: "Outdoor",
    minutes: 40,
    pace: "Gentle",
    text: "Take a refreshing walk and enjoy the sound of waves.",
    description: "Walk along a safe beach and enjoy the natural scenery while taking a break from screens and daily distractions.",
    benefits: ["Relax your mind", "Enjoy nature", "Practice mindfulness"],
    materials: ["Comfortable footwear", "Water bottle", "Sun protection"],
    steps: ["Choose a safe beach.", "Bring water and sun protection.", "Walk at a comfortable pace.", "Leave the beach clean."],
    image: Beach,
    alt: "Peaceful beach shoreline",
    des: " peaceful beach walk is one of the simplest ways to reset your mind. The steady sound of waves, the open horizon and the feel of the breeze can make worries seem smaller. This activity asks only that you walk slowly and pay attention.Choose a safe, well-known beach and check the tide times and weather before you go. Wear comfortable footwear or walk barefoot on soft sand, and bring water, sun protection and a hat. Begin at an easy pace along the shoreline. Notice the texture of the sand, the shapes of shells and the way light changes on the water. Stop for a minute to listen to the waves and to breathe deeply. If you like, collect one small thing to remember the walk, such as a photograph.Stay aware of the water, especially if the surf is strong or the tide is coming in, and never turn your back on rough waves. Avoid walking on dunes or disturbing wildlife. Take your rubbish with you, and pick up a few pieces left by others if you can. When you head home, you may feel lighter and more relaxed, and you will have given yourself a pause from screens and schedules."
  },
  {
    id: "flower-planting",
    title: "Planting Colorful Flowers",
    category: "Outdoor",
    minutes: 50,
    pace: "Gentle",
    text: "Bring more color into your garden with fresh flowers.",
    description: "Learn how to plant flowering plants and create a small colorful corner in your garden or balcony.",
    benefits: ["Learn plant care", "Improve outdoor spaces", "Enjoy gardening"],
    materials: ["Flower seedlings", "Pots", "Soil", "Gardening gloves"],
    steps: ["Choose flowers suitable for your space.", "Prepare pots and soil.", "Plant the seedlings.", "Water and care for them regularly."],
    image: Planting,
    alt: "Colorful flowers being planted",
    des: "Planting colorful flowers is a rewarding way to brighten a garden, patio or balcony. In this session you will choose a few seedlings, prepare their pots and give them a good start. Within weeks, your small corner can become a lively spot that welcomes both you and visiting bees and butterflies.Start by considering how much sun your space receives and pick flowers that suit it. Marigolds, pansies and petunias are popular beginner choices. Fill pots with fresh potting soil, loosen the roots of each seedling gently and set it in a hole slightly larger than the root ball. Firm the soil around the stem and water slowly until moisture runs out of the bottom. Space plants so they have room to grow, and mix tall and trailing varieties for a fuller look.After planting, water regularly, especially in hot weather, and remove faded blooms to encourage new flowers. Wear gloves to protect your hands and wash them afterward. Keep fertilizers and garden products away from children and pets. Take a photograph on the first day, then another after a few weeks. Seeing the difference is a quiet pleasure and a lovely reminder of what a little care can do."
  },
  {
    id: "outdoor-sketch",
    title: "Outdoor Nature Sketching",
    category: "Outdoor",
    minutes: 60,
    pace: "Gentle",
    text: "Draw the beautiful scenery around you.",
    description: "Take your sketchbook outdoors and capture landscapes, plants, or interesting natural details.",
    benefits: ["Improve observation", "Practice drawing", "Enjoy quiet outdoor time"],
    materials: ["Sketchbook", "Pencils", "Eraser", "Portable seat"],
    steps: ["Find a comfortable outdoor spot.", "Choose a simple subject.", "Draw the main shapes.", "Add details and shading."],
    image: OutSketch,
    alt: "Sketching plants outdoors",
    des: "Sketching outdoors slows you down in the best way. Sitting quietly with a pencil and paper, you begin to notice how branches bend, how light touches a rooftop or how a path curves into the distance. The drawing matters less than the attention you give to the scene.Find a comfortable spot with a pleasant view, perhaps on a bench or a portable seat. Choose one simple subject, such as a tree, a gate or a cluster of plants, rather than trying to capture everything. Draw the main shapes first, keeping the lines light. Then add details and shading where you see darker areas. Check proportions by holding up your pencil at arm length. If the light changes while you work, decide on one moment and stick with it, or take a quick photo for reference.Bring water, sun protection and a light layer, and keep your bag close if you are in a busy place. Do not worry about neatness, because rough sketches are full of life. Add a date and a short note about the weather or your mood. Over time, a sketchbook filled this way becomes a personal diary of places and seasons."
  },

  // ================= WELLNESS (7) =================
  {
    id: "morning-yoga",
    title: "Morning Yoga",
    category: "Wellness",
    minutes: 30,
    pace: "Gentle",
    text: "Start your morning with simple and mindful movements.",
    description: "Follow a beginner-friendly yoga routine using comfortable poses and gentle breathing.",
    benefits: ["Improve flexibility", "Build a morning routine", "Relax your mind"],
    materials: ["Yoga mat", "Comfortable clothing", "Water"],
    steps: ["Find a quiet space.", "Begin with gentle breathing.", "Follow beginner-friendly poses.", "Finish with a short relaxation."],
    image: Yoga,
    alt: "Yoga mat in a peaceful sunlit room",
    des: "Morning yoga is a gentle way to wake your body and settle your mind before the day gets busy. This beginner-friendly routine uses simple poses and slow breathing, so there is nothing to master and no one to impress. You will move at your own pace and listen to what your body needs.Find a quiet space and roll out your mat. Begin by sitting comfortably and taking a few slow breaths. Warm up your spine with cat-cow on hands and knees, then move into easy poses such as a forward fold, a low lunge and child’s pose. Hold each one for a few breaths, and let your exhale be long and steady. Keep your movements smooth and never push into pain. A stretch should feel mild and comfortable. Finish by lying down for a minute or two to rest.Regular practice, even for a few minutes, can make your mornings feel calmer and your body more flexible over time. Wear comfortable clothing and drink water afterward. If you are pregnant, injured or have a health condition, check with a doctor or qualified instructor before starting a new routine. Come back to this session whenever you want a soft, unhurried start to your day."
  },
  {
    id: "meditation",
    title: "Mindful Meditation",
    category: "Wellness",
    minutes: 15,
    pace: "Gentle",
    text: "Pause for a moment and focus on the present.",
    description: "Practice a short meditation session by sitting comfortably and gently bringing your attention back to your breathing.",
    benefits: ["Practice mindfulness", "Improve focus", "Create quiet time"],
    materials: ["Comfortable cushion", "Quiet space"],
    steps: ["Sit comfortably.", "Close your eyes if comfortable.", "Notice your breathing.", "Gently return your attention when distracted."],
    image: Meditating,
    alt: "Peaceful meditation space",
    des: "Mindful meditation is a short pause in which you do nothing except pay attention. In just fifteen minutes you can step away from your to-do list and practice noticing your breath, your body and the present moment. It is simple, but it can feel surprisingly refreshing.Sit in a comfortable position on a cushion or chair with your back supported and your hands resting in your lap. Close your eyes, or lower your gaze if that feels better. Breathe naturally and bring your attention to the sensation of air entering and leaving your nose or the rise and fall of your chest. When your mind wanders, which it will, gently notice where it went and return to your breath. There is no need to judge yourself, because each return is the practice itself.Choose a quiet place and silence your phone beforehand. You can set a soft timer so you do not need to watch the clock. Do not expect a perfectly empty mind. Calm often arrives in small moments rather than all at once. When you finish, open your eyes slowly and stretch before returning to your day. Practicing regularly can make quiet time feel more natural."
  },
  {
    id: "stretching",
    title: "Daily Stretching",
    category: "Wellness",
    minutes: 20,
    pace: "Gentle",
    text: "Give your body a refreshing movement break.",
    description: "Try gentle stretches for your neck, shoulders, back, and legs to break up long periods of sitting.",
    benefits: ["Improve mobility", "Reduce stiffness", "Build healthy habits"],
    materials: ["Comfortable clothing", "Yoga mat (optional)"],
    steps: ["Warm up with gentle movement.", "Stretch each area slowly.", "Avoid forcing any movement.", "Finish with relaxed breathing."],
    image: Strach,
    alt: "Gentle stretching on a yoga mat",
    des:"Daily stretching is a simple movement break for anyone who spends long hours sitting or looking at a screen. In twenty minutes you will gently release tension in your neck, shoulders, back and legs. It is a kind way to care for your body and clear your head.Wear comfortable clothing and, if you like, use a yoga mat. Begin with a few slow shoulder rolls and neck tilts to warm up. Then stretch each area one by one: reach your arms overhead, bend gently from side to side, fold forward with soft knees and stretch the fronts and backs of your legs. Hold each position for about twenty to thirty seconds and breathe slowly. You should feel a mild pull, never sharp pain. Avoid bouncing or forcing any movement.Finish with a few deep breaths and a moment of stillness. Stretching works best when it becomes a regular habit, so try linking it to something you already do, such as after waking up or before bed. Many people find short, frequent sessions more helpful than one long one. If you have an injury or a medical condition, ask a health professional which movements are suitable for you"
  },
  {
    id: "breathing",
    title: "Breathing Break",
    category: "Wellness",
    minutes: 10,
    pace: "Gentle",
    text: "Take a short break to slow down and reset.",
    description: "Create a quiet moment during your day with comfortable, slow breathing and a relaxed posture.",
    benefits: ["Encourage relaxation", "Build self-awareness", "Take a mindful break"],
    materials: ["Quiet space", "Comfortable chair"],
    steps: ["Sit in a comfortable position.", "Relax your shoulders.", "Breathe naturally and slowly.", "Return to your day when ready."],
    image: Breath,
    alt: "Calm and peaceful relaxation space",
    des: "A breathing break is the shortest way to reset during a busy day. In ten minutes you will sit quietly, slow down your breathing and let your shoulders and mind soften. It needs no equipment, and you can do it at a desk, on a sofa or by a window.Sit in a comfortable position with your feet on the floor and your hands resting in your lap. Let your shoulders drop away from your ears. Breathe in gently through your nose, then breathe out slowly, allowing the exhale to be a little longer than the inhale. Do not force it. If counting helps, try breathing in for four counts and out for six. Notice the feeling of your belly rising and falling. If your thoughts wander, bring your attention back to the breath without frustration.When the time is up, take a moment before standing and notice how you feel. Many people find that slow breathing helps them feel calmer and more focused. If you feel lightheaded, return to normal breathing and rest. This is a wellbeing practice rather than a medical treatment, so seek professional advice if you often feel anxious or unwell. Keep this activity in mind for stressful moments, since it is always available to you."
  },
  {
    id: "mindful-walk",
    title: "Mindful Walking",
    category: "Wellness",
    minutes: 25,
    pace: "Gentle",
    text: "Walk slowly and pay attention to your surroundings.",
    description: "Take a short walk while noticing your steps, the sounds around you, and the environment.",
    benefits: ["Practice awareness", "Enjoy gentle movement", "Take a screen break"],
    materials: ["Comfortable shoes"],
    steps: ["Choose a comfortable route.", "Put away distractions.", "Notice your surroundings.", "Walk at a natural pace."],
    image: MindfulWalk,
    alt: "Peaceful walking path surrounded by trees",
    des: "Mindful walking turns a short stroll into a quiet practice of attention. Instead of hurrying to a destination, you walk slowly and notice each step, each sound and each change in the world around you. It is an easy way to take a break from screens and busy thoughts.Choose a comfortable route, perhaps a park path, a quiet street or a garden. Leave your phone in your pocket, or switch it to silent. Begin by standing still and taking a few breaths. Then start to walk at a natural, unhurried pace, feeling your feet touch the ground and your arms swing gently. Notice what you can see, hear and smell, such as birdsong, wind in leaves or the scent of damp earth. When your mind drifts to your worries, kindly bring your attention back to your steps.There is no right or wrong way to do this, and you do not need to walk far. Twenty-five minutes is enough to feel the difference. Keep an eye on traffic and uneven ground, and choose a safe place. At the end, pause for a moment and notice how your body and mind feel. You may find it easy to repeat this practice daily."
  },
  {
    id: "dance-workout",
    title: "Feel-Good Dance",
    category: "Wellness",
    minutes: 30,
    pace: "Moderate",
    text: "Move to your favorite music and enjoy yourself.",
    description: "Create a short dance session using music you love. Focus on movement and having fun rather than perfect steps.",
    benefits: ["Encourage movement", "Boost your mood", "Build coordination"],
    materials: ["Music playlist", "Comfortable clothing", "Open space"],
    steps: ["Choose energetic songs.", "Clear a safe space.", "Follow a dance tutorial or freestyle.", "Cool down afterward."],
    image: Dance,
    alt: "Person dancing in a bright room",
    des: "Feel-good dance is all about joy and movement, not perfect steps. Put on songs that lift your mood, clear a bit of space and let yourself move. It is a fun way to raise your heart rate, release tension and remind yourself how good it feels to play.Start by making a short playlist of music you love, with a mix of energetic and slower songs. Clear a safe area free of sharp furniture and wear comfortable clothing and supportive shoes or soft socks, depending on your floor. Warm up for a few minutes with shoulder rolls, hip circles and light steps. Then dance freely, or follow a beginner tutorial online if you prefer some structure. Try swaying, stepping side to side, clapping or inventing your own moves. Keep going at a pace that leaves you slightly warm but still able to breathe comfortably.Keep water nearby and take breaks whenever you need them. Finish with a slow song and some gentle stretches to cool down. Dancing with a friend can make the session even more fun. If you have joint problems or a health condition, choose lower-impact moves and check with a professional if you are unsure what suits you."
  },
  {
    id: "self-care",
    title: "Personal Self-care Hour",
    category: "Wellness",
    minutes: 60,
    pace: "Gentle",
    text: "Make some time for activities that help you recharge.",
    description: "Plan a relaxing hour around simple activities you enjoy, such as reading, taking a warm shower, or listening to music.",
    benefits: ["Encourage healthy routines", "Make time for yourself", "Reflect on personal needs"],
    materials: ["Favorite book", "Music", "Comfortable space"],
    steps: ["Choose activities you enjoy.", "Put away unnecessary distractions.", "Spend time doing each activity.", "Reflect on how you feel."],
    image: Selfcare,
    alt: "Cozy self-care setting",
    des: "A personal self-care hour is time set aside for you, with no tasks and no expectations. Rather than treating rest as a reward, this activity treats it as a healthy habit. You will plan a simple hour around things that help you feel calm, comfortable and recharged.Begin by choosing two or three activities you truly enjoy. They might include reading a few chapters, listening to music, taking a warm shower, stretching, writing in a journal or sipping tea in a quiet corner. Silence unnecessary notifications and let the people around you know you will be unavailable. Prepare your space with soft light, a comfortable seat and anything you might need, so you do not have to get up. Move through your chosen activities slowly and without hurry.At the end of the hour, spend a few minutes noticing how you feel and which part helped the most. Write it down if you like, because that will guide your next self-care session. Small routines like this can make busy weeks easier to handle. Self-care looks different for everyone, so adapt the hour to your own needs. If you are struggling emotionally, reaching out to someone you trust is also a form of care."
  },

  // ================= FOOD & COOKING (7) =================
  {
    id: "sourdough",
    title: "Sourdough Baking",
    category: "Food & Cooking",
    minutes: 180,
    pace: "Moderate",
    text: "Learn the basics of making homemade sourdough bread.",
    description: "Explore bread making by learning about dough preparation, kneading, proofing, and baking. Follow a beginner-friendly recipe.",
    benefits: ["Learn baking techniques", "Practice patience", "Create homemade food"],
    materials: ["Flour", "Water", "Sourdough starter", "Salt", "Mixing bowl"],
    steps: ["Prepare your ingredients and starter.", "Mix and knead the dough.", "Allow the dough to proof according to the recipe.", "Bake and let the bread cool."],
    image: Baking,
    alt: "Fresh sourdough bread on a wooden table",
    des: "Sourdough baking is a slow, rewarding craft that turns flour, water and salt into a rustic loaf with a crisp crust and chewy crumb. The dough is leavened by a living starter, so the process rewards patience more than skill. Most of the three hours is resting time, which makes it ideal for a quiet day at home.Begin with a bubbly, active starter that was fed several hours earlier. Mix it with flour and water, let the dough rest and then add salt. Over the next hours, give it a few gentle sets of stretches and folds to build strength. Shape the dough into a round, let it rise until puffy and then bake it in a very hot oven, ideally in a covered pot to trap steam. Look for a deep golden crust and a hollow sound when you tap the bottom.Warm kitchens speed fermentation, and cool ones slow it, so watch the dough rather than the clock. Use oven gloves, because the pot and oven are extremely hot, and keep children and pets away. Let the loaf cool for at least an hour before slicing so the inside can set. Keep notes about timings and temperatures. Each loaf teaches you something, and the smell of fresh bread is a reward in itself."
  },
  {
    id: "pasta",
    title: "Homemade Pasta",
    category: "Food & Cooking",
    minutes: 90,
    pace: "Moderate",
    text: "Make fresh pasta using simple kitchen ingredients.",
    description: "Learn how to prepare fresh pasta dough and shape it into simple noodles for a homemade meal.",
    benefits: ["Learn cooking skills", "Practice hands-on creativity", "Enjoy homemade meals"],
    materials: ["Flour", "Eggs", "Mixing bowl", "Rolling pin"],
    steps: ["Combine flour and eggs.", "Knead until smooth.", "Roll the dough thinly.", "Cut and cook the pasta."],
    image: Pasta,
    alt: "Fresh homemade pasta preparation",
    des: "Homemade pasta needs only flour and eggs, yet it tastes remarkably different from the dried kind. In this session you will mix, knead, roll and cut your own fresh noodles. The process is hands-on and a little messy, which is part of the fun, and the result is a meal you can proudly say you made from scratch.Pour a mound of flour onto a clean surface and make a well in the center. Crack the eggs into it and whisk gently with a fork, slowly drawing in flour until a shaggy dough forms. Knead for about ten minutes until it feels smooth and elastic, then wrap it and rest it for thirty minutes. Roll the dough thinly with a rolling pin, dust it with flour and cut it into ribbons, such as tagliatelle or fettuccine. Cook in plenty of salted boiling water for just two or three minutes.Fresh pasta cooks very quickly, so taste a strand early to avoid overcooking. Serve it with a simple sauce of olive oil, garlic and herbs, or tomato and basil, so the pasta stays the star. Be careful with boiling water and hot pans, and wash your hands and surfaces after handling raw eggs. Leftover noodles can be dried or frozen on a tray for another day."
  },
  {
    id: "smoothies",
    title: "Fresh Fruit Smoothies",
    category: "Food & Cooking",
    minutes: 15,
    pace: "Gentle",
    text: "Blend your favorite fruits into a refreshing drink.",
    description: "Experiment with fruit combinations and make a simple smoothie using fresh ingredients.",
    benefits: ["Practice food preparation", "Explore new flavors", "Encourage fruit variety"],
    materials: ["Fresh fruits", "Milk or yogurt", "Blender", "Glass"],
    steps: ["Wash and prepare the fruits.", "Choose your favorite combination.", "Blend with your preferred liquid.", "Serve and enjoy."],
    image: Smoothie,
    alt: "Fresh fruit smoothie",
    des: "Making a fruit smoothie is a quick, cheerful way to experiment in the kitchen. In about fifteen minutes you can turn fresh fruit and a creamy base into a refreshing drink that suits your own taste. It is a great first recipe for anyone who wants to practice basic food preparation.Wash your fruit and chop it into small pieces so the blender can work easily. Good combinations include banana and strawberry, mango and pineapple, or blueberry and peach. Add a cup of milk, a plant-based drink or yogurt for creaminess, and a handful of ice if you like it cold. Blend until smooth, taste it and adjust: more fruit for sweetness, a little more liquid if it is too thick. A spoonful of oats or a squeeze of lemon can add interesting texture and brightness.Make sure the lid is secure before you blend, and keep your hands away from the blades. Unplug the blender before cleaning it. Rinse the jar straight away so nothing dries onto the sides. If you have allergies, check each ingredient label carefully. Pour your smoothie into a favorite glass, sit down and enjoy it slowly. Once you know the basics, you can invent new combinations every week"
  },
  {
    id: "seasonal-cooking",
    title: "Seasonal Market Cooking",
    category: "Food & Cooking",
    minutes: 80,
    pace: "Gentle",
    text: "Pick fresh seasonal vegetables and create a simple meal.",
    description: "Visit a local market, discover available seasonal ingredients, and prepare a simple meal inspired by what you find.",
    benefits: ["Explore local ingredients", "Learn meal preparation", "Develop cooking confidence"],
    materials: ["Seasonal vegetables", "Cooking oil", "Basic seasoning", "Kitchen utensils"],
    steps: ["Explore a local market.", "Choose fresh ingredients.", "Wash and prepare the vegetables.", "Cook a simple seasonal dish."],
    image: SeasonMarket,
    alt: "Fresh vegetables and ingredients for cooking",
    des: "Seasonal market cooking connects the way you shop with the way you eat. By visiting a local market and choosing vegetables that are at their best, you discover flavors you may not notice in a supermarket. Then you bring them home and turn them into a simple, satisfying meal.Walk through the whole market before buying anything. Look for bright colors, firm texture and pleasant smells, and ask the sellers what is in season and how they like to cook it. Choose two or three vegetables, along with a herb or two. At home, wash and cut the produce into even pieces. Then keep the cooking simple: roast with oil and salt, stir-fry quickly, or simmer into a soup. Taste as you go and adjust the seasoning.Cooking with what is available encourages creativity, and it often costs less too. Use a stable cutting board and a sharp knife with care, and keep your fingers tucked away from the blade. Handle hot pans and oven trays with oven gloves. Wash raw vegetables well before cooking. Enjoy your meal slowly, and consider writing down what you made so you can recreate it when the same ingredients return next season."
  },
  {
    id: "homemade-pizza",
    title: "Homemade Pizza Night",
    category: "Food & Cooking",
    minutes: 75,
    pace: "Moderate",
    text: "Create your own pizza with favorite toppings.",
    description: "Prepare a simple pizza at home and experiment with different sauces, vegetables, and toppings.",
    benefits: ["Practice cooking", "Explore flavors", "Share food with others"],
    materials: ["Pizza dough", "Tomato sauce", "Cheese", "Favorite toppings"],
    steps: ["Prepare the dough.", "Spread the sauce.", "Add cheese and toppings.", "Bake according to the recipe."],
    image: Pizza,
    alt: "Homemade pizza with fresh toppings",
    des: "Homemade pizza night is relaxed, delicious and easy to share. You choose the dough, the sauce and every topping, so each pizza ends up exactly as you like it. It is also a lovely activity to do with friends or family, since everyone can make their own.Start with prepared pizza dough or make your own and let it rise until soft and puffy. Preheat your oven to a high temperature, following your recipe. Stretch the dough by hand or with a rolling pin onto a lightly floured tray or baking paper. Spread a thin layer of tomato sauce, leaving a border for the crust, and add cheese. Then arrange your toppings, such as mushrooms, peppers, olives, fresh basil or sweet corn. Less is more, because too many toppings can make the base soggy.Bake until the crust is golden and the cheese is bubbling, usually ten to fifteen minutes. Use oven gloves, and let the pizza rest for a minute before slicing. Keep children and pets away from the hot oven. If you cook with raw meat, wash your hands and tools thoroughly afterward. Try new combinations each time, and you may soon have a signature pizza of your own."
  },
  {
    id: "cookie-decorating",
    title: "Creative Cookie Decorating",
    category: "Food & Cooking",
    minutes: 60,
    pace: "Gentle",
    text: "Decorate cookies with colors and fun patterns.",
    description: "Turn simple cookies into creative treats using icing, sprinkles, and different decorating techniques.",
    benefits: ["Express creativity", "Practice detail work", "Enjoy a fun kitchen activity"],
    materials: ["Plain cookies", "Icing", "Sprinkles", "Piping bags"],
    steps: ["Prepare plain cookies.", "Mix or prepare icing.", "Decorate with simple patterns.", "Allow icing to set before serving."],
    image: Cookie,
    alt: "Colorfully decorated homemade cookies",
    des:"Cookie decorating is a sweet, colorful way to play with detail. Starting with plain baked cookies, you will use icing, sprinkles and simple patterns to turn each one into a tiny piece of edible art. There is no need for professional skills, only a little patience and a love of color.Prepare your cookies and let them cool completely, because warm cookies will melt the icing. Mix or prepare your icing in a few colors, using a thicker consistency for outlines and a slightly thinner one for filling. Pipe a border around each cookie, then fill the center and use a toothpick to spread it into the corners. Add sprinkles while the icing is wet. Try simple designs like stripes, dots, hearts or flowers. Practice on a sheet of baking paper first to get comfortable with the piping bag.Let the decorated cookies sit for several hours, or overnight, until the icing is firm. Check ingredient labels if you are cooking for people with allergies, and wash your hands and tools before you start. Store the finished cookies in a single layer in an airtight container. They make lovely gifts, and the process is wonderfully calming, especially when shared with friends or family."
  },
  {
    id: "meal-prep",
    title: "Healthy Meal Preparation",
    category: "Food & Cooking",
    minutes: 60,
    pace: "Moderate",
    text: "Prepare simple meals for a more organized week.",
    description: "Practice planning and preparing a few balanced meals ahead of time using ingredients you enjoy.",
    benefits: ["Build planning skills", "Save preparation time", "Practice cooking"],
    materials: ["Fresh ingredients", "Food containers", "Kitchen utensils", "Meal plan"],
    steps: ["Choose a few simple recipes.", "Prepare and wash ingredients.", "Cook each meal safely.", "Store meals in suitable containers."],
    image: Healthymeal,
    alt: "Prepared healthy meals in containers",
    des: "Healthy meal preparation helps you organize your week and take care of yourself with less daily stress. In one focused hour, you will cook a few simple meals or components ahead of time, so busy days become easier. It is a practical skill that also gives you a sense of calm and control.Begin by choosing two or three easy recipes that share ingredients, such as roasted vegetables, a pot of grains and a protein like beans, tofu, eggs or chicken. Write a short shopping list and gather everything before you start. Wash and chop the vegetables, then cook items that need the longest first. While the oven works, prepare sauces or dressings on the side. Taste and season carefully, and keep portions in balance with plenty of vegetables.Food safety matters. Let cooked food cool slightly, then refrigerate it within two hours in clean, airtight containers. Most prepared meals keep well for three to four days, and you can freeze extra portions. Label each container with the date. Reheat food until it is steaming hot all the way through. Meal prep does not have to be perfect, and even preparing a single component can make a big difference to your week."
  },

  // ================= LEARNING (7) =================
  {
    id: "language",
    title: "Learn a New Language",
    category: "Learning",
    minutes: 30,
    pace: "Gentle",
    text: "Learn useful words and phrases in a new language.",
    description: "Start exploring a new language by practicing greetings, everyday vocabulary, and simple conversations.",
    benefits: ["Develop communication skills", "Explore another culture", "Build a learning habit"],
    materials: ["Notebook", "Language learning app", "Dictionary"],
    steps: ["Choose a language.", "Learn five useful words.", "Practice pronunciation.", "Write and review simple sentences."],
    image: Language,
    alt: "Language learning notebook and study materials",
    des: "Learning a new language opens a window onto another culture, and it can start with just thirty minutes. This session focuses on the most useful beginnings: greetings, polite phrases and a handful of everyday words. You will see that you can make real progress without long hours of study.Choose a language that interests you, perhaps one connected to a place you would like to visit or a friend you would like to talk to. Learn five useful words or phrases, such as hello, thank you, please and how much is this. Say them out loud several times, paying attention to pronunciation, and listen to a native speaker in an app or video if you can. Write the words in your notebook with a short example sentence for each. At the end, test yourself without looking at your notes.Short, regular sessions work better than long, rare ones, so try repeating this activity a few times a week. Review old words before adding new ones. Do not worry about mistakes, because they are a natural part of speaking. Use your new phrases in real life whenever possible, even by greeting yourself in the mirror. Curiosity and consistency matter more than talent, and every word you learn is a small, lasting achievement."
  },
  {
    id: "basic-coding",
    title: "Your First Coding Project",
    category: "Learning",
    minutes: 60,
    pace: "Moderate",
    text: "Try writing your first small piece of code.",
    description: "Explore programming by creating a small beginner-friendly project such as a personal webpage or a simple interactive application.",
    benefits: ["Develop problem-solving", "Understand programming basics", "Build technical confidence"],
    materials: ["Computer", "Code editor", "Beginner tutorial"],
    steps: ["Choose a beginner programming language.", "Set up your code editor.", "Follow a simple tutorial.", "Change the code and experiment."],
    image: Coding,
    alt: "Laptop showing a beginner coding project",
    des: "Writing your first piece of code can feel exciting and a little mysterious. This session guides you through a small, beginner-friendly project, such as a simple personal webpage or a tiny interactive page. The goal is not to build something perfect, but to understand how instructions turn into something you can see on screen.Open a free code editor and follow a short beginner tutorial. If you choose a webpage, you will learn the basics of HTML to structure the content and CSS to style it with colors and fonts. Type the code yourself instead of copying it, because it helps you remember. Save your file, open it in a browser and refresh to see the results. Then experiment: change a color, edit a heading or add an image. When something breaks, read the error calmly and look for a missing bracket or quote.Everyone who programs spends time fixing mistakes, so treat bugs as puzzles rather than failures. Take short breaks if you get stuck, and search for answers on trusted documentation sites. Keep your project small so you can finish it. Finishing even a modest page builds confidence. Over time, you can add more features, learn new tools and gradually build projects that feel truly your own."
  },
  {
    id: "chess",
    title: "Learn to Play Chess",
    category: "Learning",
    minutes: 45,
    pace: "Moderate",
    text: "Discover chess rules and practice your first moves.",
    description: "Learn how chess pieces move, understand the objective of the game, and practice a beginner match.",
    benefits: ["Practice strategic thinking", "Improve concentration", "Learn a new game"],
    materials: ["Chessboard", "Chess pieces", "Beginner guide"],
    steps: ["Learn how each piece moves.", "Understand check and checkmate.", "Practice basic opening moves.", "Play a beginner game."],
    image: Chess,
    alt: "Chessboard with chess pieces",
    des: "Chess is a game of strategy that is easier to start than most people think. In this session you will learn how the pieces move, what the goal of the game is and how to play a simple first match. It is a pleasant way to exercise your mind and spend time with a friend or an online partner.Set up the board so that each player has a white square in the bottom right corner, and place each queen on a square of her own color. Learn the movement of each piece, starting with pawns, then rooks, bishops, knights, the queen and the king. Next, understand check, which means the king is under attack, and checkmate, which ends the game. Practice a few basic opening ideas: control the center, develop your knights and bishops early and keep your king safe by castling. Then play a relaxed beginner game, taking your time with each move.Do not be discouraged by early losses, as every player has them. After each game, think about one move you would change next time. Short tactical puzzles are a helpful way to train your eye. Many free tutorials and apps can guide you step by step. With regular practice, you will start to see patterns, plan ahead and enjoy the quiet challenge of the game."
  },
  {
    id: "calligraphy",
    title: "Beginner Calligraphy",
    category: "Learning",
    minutes: 45,
    pace: "Gentle",
    text: "Practice beautiful lettering with simple techniques.",
    description: "Explore the art of lettering by practicing basic strokes, spacing, and simple words.",
    benefits: ["Improve hand control", "Practice focus", "Develop a creative skill"],
    materials: ["Calligraphy pen", "Practice paper", "Ink", "Pencil"],
    steps: ["Prepare your writing tools.", "Practice basic strokes.", "Learn consistent spacing.", "Write a short phrase."],
    image: Callig,
    alt: "Calligraphy writing practice",
    des: "Beginner calligraphy is the art of making letters beautiful through slow, deliberate strokes. It is a calming practice that improves hand control and focus, and it requires only a pen, some paper and a bit of patience. Even a few practice sheets can leave you with elegant results.Prepare a comfortable workspace with good light and a flat surface. Start with a pencil and practice sheet to learn the basic strokes: thin upstrokes, thick downstrokes, ovals and curves. Hold your pen at a steady angle and apply light pressure on upstrokes and slightly more on downstrokes. Repeat each stroke until it feels smooth. Then combine the strokes into letters, paying attention to spacing so that gaps between letters look even. Finally, write a short word or phrase that you like, such as your name or a favorite quote.Go slowly and breathe, because rushing causes shaky lines. Keep a paper towel nearby for ink, and cap bottles when not in use to prevent spills. Your first attempts may look uneven, and that is completely normal. Compare today’s page to your next session, and you will see steady improvement. Finished pieces can become handwritten cards, gift tags or simple wall art for your room."
  },
  {
    id: "guitar",
    title: "First Guitar Lesson",
    category: "Learning",
    minutes: 40,
    pace: "Moderate",
    text: "Learn basic guitar chords and simple strumming.",
    description: "Begin learning guitar by understanding string names, practicing basic chords, and developing a comfortable strumming rhythm.",
    benefits: ["Develop musical skills", "Improve coordination", "Build practice habits"],
    materials: ["Guitar", "Tuner", "Beginner chord chart"],
    steps: ["Learn the names of the strings.", "Tune your guitar.", "Practice a basic chord.", "Try a simple strumming pattern."],
    image: Guitar,
    alt: "Acoustic guitar in a cozy learning space",
    des: "A first guitar lesson is the beginning of a skill you can enjoy for life. In forty minutes you will learn the names of the strings, tune your instrument and play your first chord. It is a satisfying introduction, because even a simple strum can sound like real music.Hold the guitar comfortably, with the body resting on your leg and your arm relaxed. Learn the string names from thickest to thinnest: E, A, D, G, B, E. Use a tuner, which can be a small clip-on device or a free app, to tune each string. Then try an easy chord, such as E minor or A minor, using only two fingers. Press just behind the fret, and check that each string rings clearly. Add a slow strumming pattern, such as down, down, up, down.Your fingertips may feel sore at first, so keep sessions short and practice a little every day. The soreness fades as calluses form. Take breaks to rest your hands and shake out any tension. A beginner chord chart and a simple song with two or three chords make practice more rewarding. Patience matters here, because changing chords smoothly takes time. Celebrate small wins, and soon you will be playing along with songs you love."
  },

  // ================= READING & LIFESTYLE () =================
  {
    id: "silent-reading",
    title: "Sunlit Slow Reading",
    category: "Reading & Lifestyle",
    minutes: 40,
    pace: "Gentle",
    text: "Settle by a bright window with a book and a warm drink.",
    description: "Create a peaceful reading moment by choosing a book, finding a comfortable place, and enjoying a few pages without distractions.",
    benefits: ["Build a reading habit", "Improve focus", "Enjoy quiet time"],
    materials: ["Book", "Comfortable chair", "Favorite drink"],
    steps: ["Choose a book you enjoy.", "Find a comfortable reading spot.", "Put away digital distractions.", "Read at your own pace."],
    image: Reading,
    alt: "Cozy reading corner beside a sunny window",
    des: "Sunlit slow reading is a small ritual that brings back the pleasure of getting lost in a book. By choosing a comfortable spot near natural light and setting your devices aside, you give your attention a rare chance to rest and settle. It is a simple way to make an ordinary afternoon feel special.Select a book you truly want to read, not one you feel you should. Prepare your space with a comfortable chair, a blanket if you like and a warm drink, such as tea. Place your phone in another room or silence it fully. Begin by reading the first page slowly, letting your pace relax. Continue for about forty minutes without checking the time, perhaps using a quiet timer. If a sentence moves you, mark it with a pencil or note it down.Do not worry about how many pages you finish. The aim is to enjoy the experience rather than to hit a target. Reading by good light is also kinder to your eyes, so choose a bright window or a soft lamp. If you drift into a short daydream, let it pass and return to the page when you are ready. A regular reading habit can slowly improve focus and bring calm to busy days."
  },
  {
    id: "book-review",
    title: "Write a Book Review",
    category: "Reading & Lifestyle",
    minutes: 30,
    pace: "Gentle",
    text: "Reflect on a book and share your favorite ideas.",
    description: "Write a short reflection about a book you have read, including its main ideas and what you personally enjoyed.",
    benefits: ["Improve writing skills", "Practice reflection", "Remember key ideas"],
    materials: ["Book", "Notebook", "Pen"],
    steps: ["Choose a recently read book.", "Write a short summary.", "Record your favorite part.", "Share your thoughts in a short review."],
    image: Note,
    alt: "Book and notebook ready for writing",
    des: "Writing a book review is a thoughtful way to remember what you read and to understand what the book meant to you. It does not need to be formal or long. In thirty minutes, you will reflect on a story or idea and put your thoughts into a few clear paragraphs.Choose a book you finished recently, so the details are still fresh. Begin with a short summary of what the book is about, without giving away surprises. Then write about what you liked, such as the characters, the writing style or an idea that stayed with you. Include a favorite passage, quoting only a line or two. Be honest about what did not work for you and explain why. End with a sentence about who might enjoy the book, and perhaps a rating.Read your review aloud once to check that it sounds like you. You can keep it in a notebook, share it with a friend or post it in an online reading community. Looking back at your past reviews is a pleasure, because they show how your tastes change over time. This practice also strengthens your writing and helps you notice your own opinions, which makes your next book even more enjoyable."
  },
  {
    id: "digital-detox",
    title: "A Little Digital Detox",
    category: "Reading & Lifestyle",
    minutes: 60,
    pace: "Gentle",
    text: "Take an hour away from unnecessary screen time.",
    description: "Set aside your phone and spend an hour doing offline activities such as reading, walking, drawing, or relaxing.",
    benefits: ["Build screen awareness", "Make room for offline hobbies", "Practice being present"],
    materials: ["Book or hobby supplies", "Quiet space"],
    steps: ["Choose an hour for your break.", "Silence unnecessary notifications.", "Put your devices aside.", "Enjoy an offline activity."],
    image: Detox,
    alt: "Book and tea on a quiet table",
    des: "A little digital detox is one hour away from notifications, feeds and constant checking. It is not about rejecting technology, but about noticing how it fits into your day and making room for activities that need your full attention. Many people find that a short, planned break feels surprisingly refreshing.Pick an hour when you have no urgent responsibilities, and tell friends or family that you will be offline for a while. Silence notifications, put your phone and other devices in another room and, if possible, switch off the television. Then choose something offline to enjoy: read a book, take a walk, sketch, cook, tidy a shelf or simply sit by a window with tea. Keep a notebook nearby to jot down any thoughts or tasks that pop into your mind so you can deal with them later.The first ten minutes can feel strange as you notice the urge to reach for your phone. That is normal. Stay with the feeling, and it usually passes. When the hour ends, think about how you felt and what you did. If it felt good, try making it a weekly habit. Keep a way to be reached in an emergency if that is important to you."
  },
  {
    id: "room-makeover",
    title: "Cozy Room Refresh",
    category: "Reading & Lifestyle",
    minutes: 60,
    pace: "Moderate",
    text: "Refresh a small corner of your room.",
    description: "Rearrange a small part of your living space to make it more comfortable, organized, and inspiring.",
    benefits: ["Practice organization", "Improve your space", "Express personal style"],
    materials: ["Storage baskets", "Cleaning cloth", "Decorations"],
    steps: ["Choose one area to refresh.", "Remove unnecessary items.", "Clean and organize the space.", "Add a few personal touches."],
    image: Clean,
    alt: "Cozy organized bedroom corner",
    des: "A cozy room refresh is a small project that can change how your whole space feels. Instead of redoing an entire room, you will choose one corner or area and make it more comfortable, tidy and personal. In about an hour, you can create a spot that feels calm and inviting.Start by choosing the area, such as a reading nook, a desk or the space beside your bed. Take everything out that does not belong, and clean the surfaces and floor. Decide what to keep, and give each item a clear place, using baskets or boxes to hide clutter. Then add a few personal touches: a soft throw, a plant, a lamp with warm light, framed photos or a favorite candle. Try rearranging furniture slightly to improve the flow or let in more daylight.Move heavy furniture carefully, ask someone to help you lift if needed and use caution on step stools. Open a window while you clean to keep the air fresh. If you use candles, keep them away from fabrics and never leave them unattended. Stand back at the end and enjoy the change. Small changes like these often have a big effect on how relaxed you feel at home."
  },
  {
    id: "decluttering",
    title: "Simple Space Decluttering",
    category: "Reading & Lifestyle",
    minutes: 45,
    pace: "Moderate",
    text: "Make your space feel lighter by organizing one small area.",
    description: "Choose one drawer, shelf, or desk and organize it by keeping useful items and finding suitable places for everything.",
    benefits: ["Improve organization", "Create a tidier space", "Practice mindful decisions"],
    materials: ["Storage boxes", "Cleaning cloth", "Trash or donation bags"],
    steps: ["Choose one small area.", "Sort items into keep, donate, and discard.", "Clean the space.", "Put useful items back neatly."],
    image: Decluttering,
    alt: "Neatly organized shelf and living space",
    des: "Simple space decluttering is about making one small area feel lighter. Rather than facing a whole house of belongings, you choose a single drawer, shelf or desk and organize it with care. The result is a tidier space and a pleasant sense of accomplishment.Begin by emptying the area completely and wiping it clean. Sort everything into three groups: keep, donate and discard. Be kind but honest with yourself, asking whether each item is useful, needed or loved. Put things that belong elsewhere into a separate pile and return them later. Group similar items together, then place the ones you use most often where they are easiest to reach. Small boxes or dividers can help keep everything in order.Set a timer so you stay focused and do not drift into a bigger project. When the time is up, take out the donation bag and the rubbish straight away, so they do not pile up again. Wear gloves for dusty areas and take care with sharp or fragile objects. Be gentle with sentimental items, since you can set them aside for another day. A tidy drawer may seem small, but it often inspires you to continue."
  }
];
