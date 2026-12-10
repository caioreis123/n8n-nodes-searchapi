import { INodeProperties, INodePropertyOptions } from 'n8n-workflow';

const displayOptions = {
  show: {
    resource: ['walmart_search'],
  },
};

const resource: INodePropertyOptions = {
  name: 'Walmart Search',
  value: 'walmart_search',
};

const properties: INodeProperties[] = [
  {
    displayName: 'Search Query',
    name: 'q',
    type: 'string',
    default: '',
    placeholder: 'e.g. wireless headphones',
    description: 'Search Walmart products by query; optional when a seller ID is provided',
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
    displayName: 'Catalog Seller ID',
    name: 'catalog_seller_id',
    type: 'string',
    default: '',
    placeholder: 'e.g. 123456',
    description: 'Return a seller\'s catalog or search within it when a query is provided',
    displayOptions,
    routing: {
      request: {
        qs: {
          catalog_seller_id: '={{$value}}',
        },
      },
    },
  },
  {
    displayName: 'Filters',
    name: 'filters',
    type: 'collection',
    placeholder: 'Add Filters',
    default: {},
    options: [
      {
        displayName: 'Category ID',
        name: 'category_id',
        type: 'string',
        default: '',
        description: 'Filter results by Walmart category ID',
        routing: {
          request: {
            qs: {
              category_id: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Filters',
        name: 'filters',
        type: 'string',
        default: '',
        description: 'Apply additional filters to the search',
        routing: {
          request: {
            qs: {
              filters: '={{$value}}',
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
        },
        default: 0,
        description: 'Set the maximum product price to include; it cannot be lower than the minimum price',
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
        },
        default: 0,
        description: 'Set the minimum product price to include',
        routing: {
          request: {
            qs: {
              price_min: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Sort By',
        name: 'sort_by',
        type: 'options',
        options: [
          { name: 'Best Match', value: 'best_match' },
          { name: 'Best Seller', value: 'best_seller' },
          { name: 'Price: High to Low', value: 'price_high_to_low' },
          { name: 'Price: Low to High', value: 'price_low_to_high' },
        ],
        default: 'best_match',
        description: 'Choose how to sort the results',
        routing: {
          request: {
            qs: {
              sort_by: '={{$value}}',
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
        displayName: 'Store ID',
        name: 'store_id',
        type: 'string',
        default: '',
        description: 'Filter results by Walmart store for location-specific pricing and availability',
        routing: {
          request: {
            qs: {
              store_id: '={{$value}}',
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
        description: 'Choose which page of results to retrieve',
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

export const walmart_search = {
  resource,
  properties,
  docsUrl: 'https://www.searchapi.io/docs/walmart-search',
};
