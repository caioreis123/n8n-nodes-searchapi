import { INodeProperties, INodePropertyOptions } from 'n8n-workflow';
import { countryOptions, languageOptions } from '../shared/options';

const displayOptions = {
  show: {
    resource: ['bing_videos'],
  },
};

const resource: INodePropertyOptions = {
  name: 'Bing Videos',
  value: 'bing_videos',
};

const properties: INodeProperties[] = [
  {
    displayName: 'Search Query',
    name: 'q',
    type: 'string',
    required: true,
    default: '',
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
        description: 'Device type for search results',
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
        description: 'Market code for localized results',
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
        description: 'Country code for results localization',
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
        description: 'Language code for interface and results',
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
        displayName: 'Duration',
        name: 'duration',
        type: 'options',
        options: [
          { name: 'Any', value: '' },
          { name: 'Long', value: 'long' },
          { name: 'Medium', value: 'medium' },
          { name: 'Short', value: 'short' },
        ],
        default: '',
        description: 'Filter videos by duration',
        routing: {
          request: {
            qs: {
              duration: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Price',
        name: 'price',
        type: 'options',
        options: [
          { name: 'Any', value: '' },
          { name: 'Free', value: 'free' },
          { name: 'Paid', value: 'paid' },
        ],
        default: '',
        description: 'Filter videos by price',
        routing: {
          request: {
            qs: {
              price: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Quality',
        name: 'quality',
        type: 'options',
        options: [
          { name: '1080p or Higher', value: '1080p_or_higher' },
          { name: '360p or Higher', value: '360p_or_higher' },
          { name: '480p or Higher', value: '480p_or_higher' },
          { name: '720p or Higher', value: '720p_or_higher' },
          { name: 'Any', value: '' },
          { name: 'Lower Than 360p', value: 'lower_than_360p' },
        ],
        default: '',
        description: 'Filter videos by quality or resolution',
        routing: {
          request: {
            qs: {
              quality: '={{$value}}',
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
        description: 'Safe search filter level',
        routing: {
          request: {
            qs: {
              safe_search: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Source',
        name: 'source',
        type: 'options',
        options: [
          { name: 'Any', value: '' },
          { name: 'CBS', value: 'cbs' },
          { name: 'CNN', value: 'cnn' },
          { name: 'Dailymotion', value: 'dailymotion' },
          { name: 'Fox', value: 'fox' },
          { name: 'Hulu', value: 'hulu' },
          { name: 'Metacafe', value: 'metacafe' },
          { name: 'MSN', value: 'msn' },
          { name: 'MTV', value: 'mtv' },
          { name: 'Myspace', value: 'myspace' },
          { name: 'Vevo', value: 'vevo' },
          { name: 'Vimeo', value: 'vimeo' },
        ],
        default: '',
        description: 'Filter videos by source platform',
        routing: {
          request: {
            qs: {
              source: '={{$value}}',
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
        description: 'Filter videos by upload time',
        routing: {
          request: {
            qs: {
              time_period: '={{$value}}',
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
        description: 'Page number for pagination',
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

export const bing_videos = {
  resource,
  properties,
  docsUrl: 'https://www.searchapi.io/docs/bing-videos',
};
