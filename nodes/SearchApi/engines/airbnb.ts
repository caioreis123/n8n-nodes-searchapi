import { INodeProperties, INodePropertyOptions } from 'n8n-workflow';
import { currencyOptions } from '../shared/options';

const displayOptions = {
  show: {
    resource: ['airbnb'],
  },
};

const resource: INodePropertyOptions = {
  name: 'Airbnb Search',
  value: 'airbnb',
};

const properties: INodeProperties[] = [
  {
    displayName: 'Search Query',
    name: 'q',
    type: 'string',
    default: '',
    placeholder: 'Barcelona',
    description: 'Search for a location, such as Barcelona or Paris',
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
    displayName: 'Geographic Location',
    name: 'geographic_location',
    type: 'collection',
    placeholder: 'Add Geographic Location',
    default: {},
    options: [
      {
        displayName: 'Bounding Box',
        name: 'bounding_box',
        type: 'string',
        default: '',
        placeholder: '[[41.5,2.2],[41.3,2.0]]',
        description: 'Set map search bounds using [[ne_lat,ne_lng],[sw_lat,sw_lng]] coordinates',
        routing: {
          request: {
            qs: {
              bounding_box: '={{$value}}',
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
        displayName: 'Adults',
        name: 'adults',
        type: 'number',
        typeOptions: {
          minValue: 0,
          maxValue: 16,
          numberPrecision: 0,
        },
        default: 0,
        description: 'Set the number of adult guests',
        routing: {
          request: {
            qs: {
              adults: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Amenities',
        name: 'amenities',
        type: 'string',
        default: '',
        placeholder: 'wifi,pool,kitchen',
        description: 'Enter a comma-separated list of amenity keys, such as wifi,pool,kitchen',
        routing: {
          request: {
            qs: {
              amenities: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Bathrooms',
        name: 'bathrooms',
        type: 'number',
        typeOptions: {
          minValue: 0,
          maxValue: 8,
          numberPrecision: 0,
        },
        default: 0,
        description: 'Set the minimum number of bathrooms',
        routing: {
          request: {
            qs: {
              bathrooms: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Bedrooms',
        name: 'bedrooms',
        type: 'number',
        typeOptions: {
          minValue: 0,
          maxValue: 8,
          numberPrecision: 0,
        },
        default: 0,
        description: 'Set the minimum number of bedrooms',
        routing: {
          request: {
            qs: {
              bedrooms: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Beds',
        name: 'beds',
        type: 'number',
        typeOptions: {
          minValue: 0,
          maxValue: 8,
          numberPrecision: 0,
        },
        default: 0,
        description: 'Set the minimum number of beds',
        routing: {
          request: {
            qs: {
              beds: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Check-In Date',
        name: 'check_in_date',
        type: 'string',
        default: '',
        placeholder: '2026-08-15',
        description: 'Set the check-in date in YYYY-MM-DD format',
        routing: {
          request: {
            qs: {
              check_in_date: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Check-Out Date',
        name: 'check_out_date',
        type: 'string',
        default: '',
        placeholder: '2026-08-22',
        description: 'Set the check-out date in YYYY-MM-DD format; requires a check-in date',
        routing: {
          request: {
            qs: {
              check_out_date: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Children',
        name: 'children',
        type: 'number',
        typeOptions: {
          minValue: 0,
          maxValue: 15,
          numberPrecision: 0,
        },
        default: 0,
        description: 'Set the number of children guests',
        routing: {
          request: {
            qs: {
              children: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Include Taxes',
        name: 'include_taxes',
        type: 'options',
        options: [
          { name: 'False', value: 'false' },
          { name: 'True', value: 'true' },
        ],
        default: 'false',
        description: 'Whether to include taxes in search-card pricing',
        routing: {
          request: {
            qs: {
              include_taxes: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Infants',
        name: 'infants',
        type: 'number',
        typeOptions: {
          minValue: 0,
          maxValue: 5,
          numberPrecision: 0,
        },
        default: 0,
        description: 'Set the number of infant guests',
        routing: {
          request: {
            qs: {
              infants: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Maximum Price',
        name: 'price_max',
        type: 'number',
        typeOptions: {
          minValue: 0,
          numberPrecision: 0,
        },
        default: 0,
        description: 'Set the maximum price per night',
        routing: {
          request: {
            qs: {
              price_max: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Minimum Price',
        name: 'price_min',
        type: 'number',
        typeOptions: {
          minValue: 0,
          numberPrecision: 0,
        },
        default: 0,
        description: 'Set the minimum price per night',
        routing: {
          request: {
            qs: {
              price_min: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Pets',
        name: 'pets',
        type: 'number',
        typeOptions: {
          minValue: 0,
          maxValue: 5,
          numberPrecision: 0,
        },
        default: 0,
        description: 'Set the number of pets',
        routing: {
          request: {
            qs: {
              pets: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Property Types',
        name: 'property_types',
        type: 'string',
        default: '',
        placeholder: 'apartment,house',
        description: 'Enter a comma-separated list of property type keys',
        routing: {
          request: {
            qs: {
              property_types: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Time Period',
        name: 'time_period',
        type: 'options',
        options: [
          { name: 'One Month', value: 'one_month' },
          { name: 'One Week', value: 'one_week' },
          { name: 'Weekend Trip', value: 'weekend_trip' },
        ],
        default: 'one_week',
        description: 'Choose a flexible trip length when searching without specific dates',
        routing: {
          request: {
            qs: {
              time_period: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Type of Place',
        name: 'type_of_place',
        type: 'options',
        options: [
          { name: 'Any', value: 'any' },
          { name: 'Any ()', value: '' },
          { name: 'Entire Home', value: 'entire_home' },
          { name: 'Room', value: 'room' },
        ],
        default: '',
        description: 'Choose the type of accommodation to search for',
        routing: {
          request: {
            qs: {
              type_of_place: '={{$value}}',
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
        displayName: 'Airbnb Domain',
        name: 'airbnb_domain',
        type: 'string',
        default: 'airbnb.com',
        placeholder: 'airbnb.com',
        description: 'Set the Airbnb domain to influence language and regional results',
        routing: {
          request: {
            qs: {
              airbnb_domain: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Currency',
        name: 'currency',
        type: 'options',
        options: currencyOptions([
          'USD', 'AUD', 'BRL', 'BGN', 'BAM', 'CAD', 'CLP', 'CNY', 'COP', 'CRC', 'CZK', 'DKK', 'EGP',
          'AED', 'EUR', 'GHS', 'GTQ', 'HNL', 'HKD', 'HUF', 'INR', 'IDR', 'ILS', 'JPY', 'KZT', 'KES',
          'MYR', 'MXN', 'MAD', 'TWD', 'NZD', 'NOK', 'PEN', 'PHP', 'PLN', 'GBP', 'QAR', 'RON', 'RUB',
          'SAR', 'SGD', 'ZAR', 'KRW', 'SEK', 'CHF', 'THB', 'TRY', 'UGX', 'UAH', 'UYU', 'VND',
        ]),
        default: 'USD',
        description: 'Set the currency code for pricing',
        routing: {
          request: {
            qs: {
              currency: '={{$value}}',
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
        displayName: 'Next Page Token',
        name: 'next_page_token',
        type: 'string',
        typeOptions: { password: true },
        default: '',
        description: 'Enter a token to retrieve the next page of results',
        routing: {
          request: {
            qs: {
              next_page_token: '={{$value}}',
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

export const airbnb = {
  resource,
  properties,
  docsUrl: 'https://www.searchapi.io/docs/airbnb',
};
