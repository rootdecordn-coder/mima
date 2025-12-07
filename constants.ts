import { PromptTemplate, ThemeType } from './types';

export const NOEL_TEMPLATES: PromptTemplate[] = [
  {
    id: 'n1',
    title: 'Giáng Sinh Ấm Áp',
    description: 'Chân dung bên lò sưởi ấm cúng',
    thumbnailColor: 'bg-red-800',
    prompt: 'A portrait of the character sitting in a cozy living room decorated for Christmas, warm fireplace, glowing Christmas tree with colorful ornaments, holding a cup of hot cocoa, soft cinematic lighting, hyper-realistic, 8k resolution, festive atmosphere, bokeh background.',
  },
  {
    id: 'n2',
    title: 'Cưỡi Xe Cùng Santa',
    description: 'Ngồi xe trượt tuyết cùng Ông Già Noel',
    thumbnailColor: 'bg-green-700',
    prompt: 'A photorealistic portrait of the character sitting happily next to Santa Claus inside a magical flying sleigh pulled by reindeer. They are flying across a starry snowy night sky with a full moon. The character is wearing warm winter clothes. Cinematic lighting, magical sparkles, vibrant colors, highly detailed, 8k resolution, real photography style, sharp focus on face.',
  },
  {
    id: 'n3',
    title: 'Thành Phố Tuyết',
    description: 'Dạo phố đêm Noel lấp lánh',
    thumbnailColor: 'bg-blue-900',
    prompt: 'A portrait of the character standing in a magical Christmas street scene at night, heavy snow falling, golden lights decorating buildings, a giant decorated pine tree in the background, cinematic depth of field, photorealistic, 8k.',
  },
  {
    id: 'n4',
    title: 'Vườn Đào Tuyết',
    description: 'Lãng mạn giữa vườn hoa tuyết trắng',
    thumbnailColor: 'bg-pink-700',
    prompt: 'A portrait of the character standing in a dreamy cherry blossom (Sakura) garden covered in soft white snow. Pink flower petals falling mixed with snowflakes. Soft winter sunlight, ethereal atmosphere, cinematic lighting, photorealistic, 8k resolution, romantic and cold beauty.',
  }
];

export const TET_TEMPLATES: PromptTemplate[] = [
  {
    id: 't1',
    title: 'Đường Hoa Xuân',
    description: 'Rực rỡ sắc hoa ngày Tết',
    thumbnailColor: 'bg-pink-600',
    prompt: 'A portrait of the character standing in the center of Nguyen Hue flower street festival, surrounded by magnificent floral sculptures and massive yellow apricot blossom gardens, sunny bright blue sky, festive atmosphere, iconic city landmarks in background, photorealistic, 8k resolution, cinematic lighting.',
  },
  {
    id: 't2',
    title: 'Áo Dài Truyền Thống',
    description: 'Chân dung duyên dáng bên hoa đào',
    thumbnailColor: 'bg-red-600',
    prompt: 'A portrait of the character wearing traditional red and gold Ao Dai, holding a branch of pink peach blossoms, soft natural lighting, bokeh background of a temple during Tet holiday, elegant, hyper-realistic portrait, 8k.',
  },
  {
    id: 't3',
    title: 'Phố Cổ Ngày Tết',
    description: 'Dạo bước phố cổ Hội An',
    thumbnailColor: 'bg-orange-700',
    prompt: 'A portrait of the character walking in Hoi An Ancient Town during Tet Lunar New Year, surrounded by yellow apricot blossom pots and red lanterns hanging everywhere, wearing traditional clothing, warm yellow lighting, watercolor art style, highly detailed.',
  },
  {
    id: 't4',
    title: 'Đi Chùa Đầu Năm',
    description: 'Cầu bình an, may mắn',
    thumbnailColor: 'bg-yellow-600',
    prompt: 'A portrait of the character visiting a peaceful ancient Vietnamese temple during Tet holiday, holding burning incense sticks, wearing traditional Ao Dai, blurred background of temple architecture and yellow apricot blossoms, sacred atmosphere, soft morning sunlight, cinematic lighting, photorealistic, 8k.',
  }
];

export const ASPECT_RATIOS = [
  { value: '1:1', label: 'Vuông (Instagram)' },
  { value: '16:9', label: 'Ngang (Youtube/Web)' },
  { value: '9:16', label: 'Dọc (Tiktok/Story)' },
  { value: '3:4', label: 'Chân dung (FB)' },
];