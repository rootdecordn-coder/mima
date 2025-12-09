
import { PromptTemplate, ThemeType } from './types';

export const ART_STYLES = [
  { 
    value: 'none', 
    label: '✨ Mặc định (Theo mô tả)', 
    prompt: '' 
  },
  { 
    value: 'realistic', 
    label: '📸 Chân thực (Realistic)', 
    prompt: 'photorealistic, 8k, highly detailed, realistic texture, cinematic lighting, raw photography' 
  },
  { 
    value: 'anime', 
    label: '🎨 Anime/Manga', 
    prompt: 'anime style, manga style, studio ghibli inspired, vibrant colors, detailed lines, cel shading' 
  },
  { 
    value: '3d-cute', 
    label: '🧸 3D Cute (Pixar)', 
    prompt: '3d render, c4d, pixar style, disney style, cute, plastic texture, soft lighting, octane render' 
  },
  { 
    value: 'watercolor', 
    label: '🖌️ Màu nước (Watercolor)', 
    prompt: 'watercolor painting, soft edges, artistic, dreamy, paper texture, wet on wet' 
  },
  { 
    value: 'oil-painting', 
    label: '🖼️ Sơn dầu (Oil Painting)', 
    prompt: 'oil painting, thick brush strokes, canvas texture, artistic, masterpiece, classic art' 
  },
  { 
    value: 'cyberpunk', 
    label: 'neon Cyberpunk', 
    prompt: 'cyberpunk style, neon lights, futuristic, high contrast, synthwave aesthetic' 
  },
  { 
    value: 'vintage', 
    label: '🎞️ Cổ điển (Vintage)', 
    prompt: 'vintage photo, retro style, film grain, 90s aesthetic, nostalgic, polaroid style' 
  },
];

export const NOEL_TEMPLATES: PromptTemplate[] = [
  {
    id: 'n1',
    title: 'Giáng Sinh Ấm Áp',
    description: 'Chân dung bên lò sưởi ấm cúng',
    thumbnailColor: 'bg-red-800',
    prompt: 'A portrait of the character sitting in a cozy living room decorated for Christmas, warm fireplace, glowing Christmas tree with colorful ornaments, holding a cup of hot cocoa, festive atmosphere, bokeh background.',
  },
  {
    id: 'n2',
    title: 'Cưỡi Xe Cùng Santa',
    description: 'Ngồi xe trượt tuyết cùng Ông Già Noel',
    thumbnailColor: 'bg-green-700',
    prompt: 'A portrait of the character sitting happily next to Santa Claus inside a magical flying sleigh pulled by reindeer. They are flying across a starry snowy night sky with a full moon. The character is wearing warm winter clothes. Magical sparkles.',
  },
  {
    id: 'n3',
    title: 'Thành Phố Tuyết',
    description: 'Dạo phố đêm Noel lấp lánh',
    thumbnailColor: 'bg-blue-900',
    prompt: 'A portrait of the character standing in a magical Christmas street scene at night, heavy snow falling, golden lights decorating buildings, a giant decorated pine tree in the background.',
  },
  {
    id: 'n4',
    title: 'Vườn Đào Tuyết',
    description: 'Lãng mạn giữa vườn hoa tuyết trắng',
    thumbnailColor: 'bg-pink-700',
    prompt: 'A portrait of the character standing in a dreamy cherry blossom (Sakura) garden covered in soft white snow. Pink flower petals falling mixed with snowflakes. Soft winter sunlight, ethereal atmosphere.',
  },
  {
    id: 'n5',
    title: 'Người Tuyết Vui Nhộn',
    description: 'Chơi đùa cùng người tuyết',
    thumbnailColor: 'bg-cyan-600',
    prompt: 'A cheerful scene of the character building a snowman in a snowy park during the day. Bright sunlight reflecting on the snow, wearing colorful scarf and mittens, playful atmosphere.',
  },
  {
    id: 'n6',
    title: 'Thiên Thần Giáng Sinh',
    description: 'Hóa thân thành thiên thần',
    thumbnailColor: 'bg-yellow-500',
    prompt: 'Fantasy portrait of the character as a Christmas angel with glowing white wings, wearing a flowing white and gold robe, standing in clouds with starry night background, holy and magical atmosphere.',
  }
];

export const TET_TEMPLATES: PromptTemplate[] = [
  {
    id: 't1',
    title: 'Đường Hoa Xuân',
    description: 'Rực rỡ sắc hoa ngày Tết',
    thumbnailColor: 'bg-pink-600',
    prompt: 'A portrait of the character standing in the center of Nguyen Hue flower street festival, surrounded by magnificent floral sculptures and massive yellow apricot blossom gardens, sunny bright blue sky, festive atmosphere, iconic city landmarks in background.',
  },
  {
    id: 't2',
    title: 'Áo Dài Truyền Thống',
    description: 'Chân dung duyên dáng bên hoa đào',
    thumbnailColor: 'bg-red-600',
    prompt: 'A portrait of the character wearing traditional red and gold Ao Dai, holding a branch of pink peach blossoms, soft natural lighting, bokeh background of a temple during Tet holiday, elegant.',
  },
  {
    id: 't3',
    title: 'Phố Cổ Ngày Tết',
    description: 'Dạo bước phố cổ Hội An',
    thumbnailColor: 'bg-orange-700',
    prompt: 'A portrait of the character walking in Hoi An Ancient Town during Tet Lunar New Year, surrounded by yellow apricot blossom pots and red lanterns hanging everywhere, wearing traditional clothing, warm yellow lighting.',
  },
  {
    id: 't4',
    title: 'Đi Chùa Đầu Năm',
    description: 'Cầu bình an, may mắn',
    thumbnailColor: 'bg-yellow-600',
    prompt: 'A portrait of the character visiting a peaceful ancient Vietnamese temple during Tet holiday, holding burning incense sticks, wearing traditional Ao Dai, blurred background of temple architecture and yellow apricot blossoms, sacred atmosphere, soft morning sunlight.',
  },
  {
    id: 't5',
    title: 'Bếp Lửa Nấu Bánh',
    description: 'Bên nồi bánh chưng ấm cúng',
    thumbnailColor: 'bg-green-800',
    prompt: 'A nostalgic scene of the character sitting next to a large boiling pot of Banh Chung on a wood fire at night. Rustic Vietnamese village setting, family members around, warm firelight illuminating faces, cozy traditional Tet atmosphere.',
  },
  {
    id: 't6',
    title: 'Múa Lân Sư Rồng',
    description: 'Rộn ràng cùng đoàn lân',
    thumbnailColor: 'bg-red-500',
    prompt: 'Action shot of the character posing dynamically with a colorful Lion Dance troupe performing on a busy street. Red firecrackers exploding confetti in the air, energetic atmosphere, vibrant colors of red and yellow.',
  }
];

export const ASPECT_RATIOS = [
  { value: '1:1', label: 'Vuông (Instagram)' },
  { value: '4:3', label: 'Ngang (Ảnh thường)' },
  { value: '3:4', label: 'Dọc (Ảnh chân dung)' },
  { value: '16:9', label: 'Ngang (Youtube/Web)' },
  { value: '9:16', label: 'Dọc (Tiktok/Story)' },
];
