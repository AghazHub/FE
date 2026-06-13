/**
 * Utility functions for managing form state in URL parameters
 * This allows form data to persist across redirects
 */

export interface FormUrlState {
  email?: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  countryCode?: string;
  address?: string;
  customFields?: Record<string, any>;
}

/**
 * Extracts form data from URL search parameters
 * @param searchParams - URLSearchParams object from useSearchParams()
 * @returns FormUrlState object with extracted form data
 */
export function extractFormDataFromURL(searchParams: URLSearchParams): FormUrlState {
  const formData: FormUrlState = {};
  
  // Extract basic fields
  const email = searchParams.get("email");
  const firstName = searchParams.get("firstName");
  const lastName = searchParams.get("lastName");
  const phone = searchParams.get("phone");
  const countryCode = searchParams.get("countryCode");
  const address = searchParams.get("address");
  
  if (email) formData.email = email;
  if (firstName) formData.firstName = firstName;
  if (lastName) formData.lastName = lastName;
  if (phone) formData.phone = phone;
  if (countryCode) formData.countryCode = countryCode;
  if (address) formData.address = address;
  
  // Extract custom fields (prefixed with "cf_")
  const customFields: Record<string, any> = {};
  searchParams.forEach((value, key) => {
    if (key.startsWith("cf_")) {
      const fieldName = key.substring(3); // Remove "cf_" prefix
      try {
        // Try to parse as JSON (for arrays/objects)
        customFields[fieldName] = JSON.parse(value);
      } catch {
        // If parsing fails, use as string
        customFields[fieldName] = value;
      }
    }
  });
  
  if (Object.keys(customFields).length > 0) {
    formData.customFields = customFields;
  }
  
  return formData;
}

/**
 * Builds a URL with form data as query parameters
 * @param baseUrl - The base URL (e.g., "/form/123")
 * @param formData - FormUrlState object with form data
 * @returns Complete URL with query parameters
 */
export function buildFormURLWithData(baseUrl: string, formData: FormUrlState): string {
  const params = new URLSearchParams();
  
  // Add basic fields if they exist
  if (formData.email) params.set("email", formData.email);
  if (formData.firstName) params.set("firstName", formData.firstName);
  if (formData.lastName) params.set("lastName", formData.lastName);
  if (formData.phone) params.set("phone", formData.phone);
  if (formData.countryCode) params.set("countryCode", formData.countryCode);
  if (formData.address) params.set("address", formData.address);
  
  // Add custom fields with "cf_" prefix
  if (formData.customFields) {
    Object.entries(formData.customFields).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== "") {
        // Serialize arrays and objects as JSON
        const serializedValue = typeof value === "object" 
          ? JSON.stringify(value) 
          : String(value);
        params.set(`cf_${key}`, serializedValue);
      }
    });
  }
  
  // Build final URL
  const queryString = params.toString();
  return queryString ? `${baseUrl}?${queryString}` : baseUrl;
}

/**
 * Gets the current form data from URL and prepares it for API calls
 * Useful when you need to use the form data after redirecting back
 * @param searchParams - URLSearchParams object
 * @returns Object ready for API submission
 */
export function prepareFormDataForAPI(searchParams: URLSearchParams) {
  const formData = extractFormDataFromURL(searchParams);
  
  return {
    first_name: formData.firstName || "",
    last_name: formData.lastName || "",
    email: formData.email || "",
    phone: formData.phone || "",
    address: formData.address || "",
    response: formData.customFields || {},
    // Include any additional data you need
    metadata: {
      countryCode: formData.countryCode,
    }
  };
}
