import { INodeProperties, INodePropertyOptions } from 'n8n-workflow';
import { countryOptions, languageOptions } from '../shared/options';

const displayOptions = {
  show: {
    resource: ['bing_images'],
  },
};

const resource: INodePropertyOptions = {
  name: 'Bing Images',
  value: 'bing_images',
};

const properties: INodeProperties[] = [
  {
    displayName: 'Search Query',
    name: 'q',
    type: 'string',
    required: true,
    default: '',
    placeholder: 'e.g., mountain landscape',
    description: 'Search query for images',
    displayOptions,
    routing: {
      request: {
        qs: {
          q: '={{$value}}',
        },
      },
    },
  },
  {
    displayName: 'Device',
    name: 'device',
    type: 'collection',
    placeholder: 'Add Device',
    default: {},
    options: [
      {
        displayName: 'Device',
        name: 'device',
        type: 'options',
        options: [
          { name: 'Desktop', value: 'desktop' },
          { name: 'Mobile', value: 'mobile' },
          { name: 'Tablet', value: 'tablet' },
        ],
        default: 'desktop',
        description: 'Device type used to retrieve search results',
        routing: {
          request: {
            qs: {
              device: '={{$value}}',
            },
          },
        },
      },
    ],
    displayOptions,
  },
  {
    displayName: 'Geographic Location',
    name: 'geographic_location',
    type: 'collection',
    placeholder: 'Add Geographic Location',
    default: {},
    options: [
      {
        displayName: 'Market Code',
        name: 'market_code',
        type: 'options',
        options: [
          { name: 'Any', value: '' },
          { name: 'Da Dk', value: 'da-dk' },
          { name: 'De At', value: 'de-at' },
          { name: 'De Ch', value: 'de-ch' },
          { name: 'De De', value: 'de-de' },
          { name: 'En Au', value: 'en-au' },
          { name: 'En Ca', value: 'en-ca' },
          { name: 'En Gb', value: 'en-gb' },
          { name: 'En ID', value: 'en-id' },
          { name: 'En In', value: 'en-in' },
          { name: 'En My', value: 'en-my' },
          { name: 'En Nz', value: 'en-nz' },
          { name: 'En Ph', value: 'en-ph' },
          { name: 'En Us', value: 'en-us' },
          { name: 'En Za', value: 'en-za' },
          { name: 'Es Ar', value: 'es-ar' },
          { name: 'Es Cl', value: 'es-cl' },
          { name: 'Es Es', value: 'es-es' },
          { name: 'Es Mx', value: 'es-mx' },
          { name: 'Es Us', value: 'es-us' },
          { name: 'Fi Fi', value: 'fi-fi' },
          { name: 'Fr Be', value: 'fr-be' },
          { name: 'Fr Ca', value: 'fr-ca' },
          { name: 'Fr Ch', value: 'fr-ch' },
          { name: 'Fr Fr', value: 'fr-fr' },
          { name: 'It It', value: 'it-it' },
          { name: 'Ja Jp', value: 'ja-jp' },
          { name: 'Ko Kr', value: 'ko-kr' },
          { name: 'Nl Be', value: 'nl-be' },
          { name: 'Nl Nl', value: 'nl-nl' },
          { name: 'No No', value: 'no-no' },
          { name: 'Pl Pl', value: 'pl-pl' },
          { name: 'Pt Br', value: 'pt-br' },
          { name: 'Ru Ru', value: 'ru-ru' },
          { name: 'Sv Se', value: 'sv-se' },
          { name: 'Tr Tr', value: 'tr-tr' },
          { name: 'Zh Cn', value: 'zh-cn' },
          { name: 'Zh Hk', value: 'zh-hk' },
          { name: 'Zh Tw', value: 'zh-tw' },
        ],
        default: '',
        description: 'Market code combining a language and country, such as en-us or fr-fr',
        routing: {
          request: {
            qs: {
              market_code: '={{$value}}',
            },
          },
        },
      },
    ],
    displayOptions,
  },
  {
    displayName: 'Localization',
    name: 'localization',
    type: 'collection',
    placeholder: 'Add Localization',
    default: {},
    options: [
      {
        displayName: 'Country Code',
        name: 'country_code',
        type: 'options',
        options: countryOptions([
          'AR', 'AU', 'AT', 'BE', 'BR', 'CA', 'CL', 'DK', 'FI', 'FR', 'DE', 'HK', 'IN', 'ID', 'IT',
          'JP', 'KR', 'MY', 'MX', 'NL', 'NZ', 'NO', 'PL', 'PT', 'PH', 'RU', 'SA', 'ZA', 'ES', 'SE',
          'CH', 'TW', 'TR', 'GB', 'US', 'CN',
        ]),
        default: 'US',
        description: 'Two-letter ISO 3166-1 country code',
        routing: {
          request: {
            qs: {
              country_code: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Language',
        name: 'language',
        type: 'options',
        options: languageOptions([
          '', 'ar', 'eu', 'bn', 'bg', 'ca', 'zh-hans', 'zh-hant', 'hr', 'cs', 'da', 'nl', 'en',
          'en-gb', 'et', 'fi', 'fr', 'gl', 'de', 'gu', 'he', 'hi', 'hu', 'is', 'it', 'ja', 'jp',
          'kn', 'ko', 'lv', 'lt', 'ms', 'ml', 'mr', 'nb', 'pl', 'pt-br', 'pt-pt', 'pa', 'ro', 'ru',
          'sr', 'sk', 'sl', 'es', 'sv', 'ta', 'te', 'th', 'tr', 'uk', 'vi',
        ]),
        default: '',
        description: 'Language code for the search results interface',
        routing: {
          request: {
            qs: {
              language: '={{$value}}',
            },
          },
        },
      },
    ],
    displayOptions,
  },
  {
    displayName: 'Filters',
    name: 'filters',
    type: 'collection',
    placeholder: 'Add Filters',
    default: {},
    options: [
      {
        displayName: 'Aspect Ratio',
        name: 'aspect_ratio',
        type: 'options',
        options: [
          { name: 'Any', value: '' },
          { name: 'Square', value: 'square' },
          { name: 'Tall', value: 'tall' },
          { name: 'Wide', value: 'wide' },
        ],
        default: '',
        description: 'Filter images by aspect ratio; Bing may apply this filter loosely',
        routing: {
          request: {
            qs: {
              aspect_ratio: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Color',
        name: 'color',
        type: 'options',
        options: [
          { name: 'Any', value: '' },
          { name: 'Black', value: 'black' },
          { name: 'Black and White', value: 'black_and_white' },
          { name: 'Blue', value: 'blue' },
          { name: 'Brown', value: 'brown' },
          { name: 'Color', value: 'color' },
          { name: 'Gray', value: 'gray' },
          { name: 'Green', value: 'green' },
          { name: 'Orange', value: 'orange' },
          { name: 'Pink', value: 'pink' },
          { name: 'Purple', value: 'purple' },
          { name: 'Red', value: 'red' },
          { name: 'Teal', value: 'teal' },
          { name: 'White', value: 'white' },
          { name: 'Yellow', value: 'yellow' },
        ],
        default: '',
        description: 'Filter images by color',
        routing: {
          request: {
            qs: {
              color: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Image Type',
        name: 'image_type',
        type: 'options',
        options: [
          { name: 'Any', value: '' },
          { name: 'Clipart', value: 'clipart' },
          { name: 'Face', value: 'face' },
          { name: 'GIF', value: 'gif' },
          { name: 'Head and Shoulders', value: 'head_and_shoulders' },
          { name: 'Line Drawing', value: 'line_drawing' },
          { name: 'Photo', value: 'photo' },
          { name: 'Transparent', value: 'transparent' },
        ],
        default: '',
        description: 'Filter images by type',
        routing: {
          request: {
            qs: {
              image_type: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Minimum Size',
        name: 'min_size',
        type: 'string',
        default: '',
        placeholder: 'e.g., 800x600',
        description: 'Minimum image dimensions in WidthxHeight format; Bing may return smaller images',
        routing: {
          request: {
            qs: {
              min_size: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Safe Search',
        name: 'safe_search',
        type: 'options',
        options: [
          { name: 'Moderate', value: 'moderate' },
          { name: 'Off', value: 'off' },
          { name: 'Strict', value: 'strict' },
        ],
        default: 'moderate',
        description: 'SafeSearch setting for filtering adult content',
        routing: {
          request: {
            qs: {
              safe_search: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Size',
        name: 'size',
        type: 'options',
        options: [
          { name: 'Any', value: '' },
          { name: 'Extra Large', value: 'extra_large' },
          { name: 'Large', value: 'large' },
          { name: 'Medium', value: 'medium' },
          { name: 'Small', value: 'small' },
        ],
        default: '',
        description: 'Filter images by size category; Bing may apply this filter loosely',
        routing: {
          request: {
            qs: {
              size: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Time Period',
        name: 'time_period',
        type: 'options',
        options: [
          { name: 'Any', value: '' },
          { name: 'Last Day', value: 'last_day' },
          { name: 'Last Month', value: 'last_month' },
          { name: 'Last Week', value: 'last_week' },
          { name: 'Last Year', value: 'last_year' },
        ],
        default: '',
        description: 'Filter images by time period',
        routing: {
          request: {
            qs: {
              time_period: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Usage Rights',
        name: 'usage_rights',
        type: 'options',
        options: [
          { name: 'Any', value: '' },
          { name: 'Creative Commons Licenses', value: 'creative_commons_licenses' },
          { name: 'Free to Modify, Share, and Use', value: 'free_to_modify_share_and_use' },
          { name: 'Free to Modify, Share, and Use Commercially', value: 'free_to_modify_share_and_use_commercial' },
          { name: 'Free to Share and Use', value: 'free_to_share_and_use' },
          { name: 'Free to Share and Use Commercially', value: 'free_to_share_and_use_commercial' },
          { name: 'Public Domain', value: 'public_domain' },
        ],
        default: '',
        description: 'Filter images by usage rights',
        routing: {
          request: {
            qs: {
              usage_rights: '={{$value}}',
            },
          },
        },
      },
    ],
    displayOptions,
  },
  {
    displayName: 'Pagination',
    name: 'pagination',
    type: 'collection',
    placeholder: 'Add Pagination',
    default: {},
    options: [
      {
        displayName: 'Page Number',
        name: 'page',
        type: 'number',
        typeOptions: {
          minValue: 1,
          numberPrecision: 0,
        },
        default: 1,
        description: 'Page number for pagination, starting at 1',
        routing: {
          request: {
            qs: {
              page: '={{$value}}',
            },
          },
        },
      },
    ],
    displayOptions,
  },
  {
    displayName: 'Zero Data Retention',
    name: 'zero_data_retention',
    type: 'collection',
    placeholder: 'Add Zero Data Retention',
    default: {},
    options: [
      {
        displayName: 'Zero Retention',
        name: 'zero_retention',
        type: 'boolean',
        default: false,
        description: 'Whether to disable all logging and persistent storage. No request parameters, HTML, or JSON responses are stored or logged. Suitable for high-compliance use cases. Debugging and support may be limited while enabled.',
        routing: {
          request: {
            qs: {
              zero_retention: '={{$value}}',
            },
          },
        },
      },
    ],
    displayOptions,
  },
];

export const bing_images = {
  resource,
  properties,
  docsUrl: 'https://www.searchapi.io/docs/bing-images',
};
