import { parsePhoneNumber, isValidPhoneNumber } from "libphonenumber-js";
import {
  getCountries,
  getCountryCallingCode as getCallingCode,
} from "react-phone-number-input";
import en from "react-phone-number-input/locale/en.json";

export interface Country {
  code: string;
  name: string;
  flag: string;
  dialCode: string;
  format?: string;
}

export interface PhoneValidationResult {
  isValid: boolean;
  error: string | null;
  formattedPhone: string;
}

const countryNames = en as Record<string, string>;

const getCountryFlag = (countryCode: string): string => {
  const codePoints = countryCode
    .toUpperCase()
    .split("")
    .map((char) => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
};

export const COUNTRIES: Country[] = getCountries()
  .map((countryCode) => ({
    code: countryCode,
    name: countryNames[countryCode] || countryCode,
    flag: getCountryFlag(countryCode),
    dialCode: `+${getCallingCode(countryCode)}`,
  }))
  .filter((country) => country.dialCode !== "+undefined");

const POPULAR_COUNTRIES = [
  "US",
  "CA",
  "GB",
  "AU",
  "DE",
  "FR",
  "JP",
  "IN",
  "BR",
  "MX",
];

export const getSortedCountries = (): Country[] => {
  const popular = COUNTRIES.filter((country) =>
    POPULAR_COUNTRIES.includes(country.code)
  );
  const others = COUNTRIES.filter(
    (country) => !POPULAR_COUNTRIES.includes(country.code)
  ).sort((a, b) => a.name.localeCompare(b.name));

  return [...popular, ...others];
};

export const validatePhoneNumber = (
  phoneNumber: string,
  countryCode?: string
): PhoneValidationResult => {
  if (!phoneNumber || phoneNumber.trim() === "") {
    return {
      isValid: true,
      error: null,
      formattedPhone: "",
    };
  }

  try {
    if (countryCode) {
      const isValid = isValidPhoneNumber(phoneNumber, countryCode as any);

      if (!isValid) {
        return {
          isValid: false,
          error: `Please enter a valid phone number for ${
            countryNames[countryCode] || countryCode
          }`,
          formattedPhone: phoneNumber,
        };
      }

      const parsed = parsePhoneNumber(phoneNumber, countryCode as any);
      return {
        isValid: true,
        error: null,
        formattedPhone: parsed.formatInternational(),
      };
    } else {
      const isValid = isValidPhoneNumber(phoneNumber);

      if (!isValid) {
        return {
          isValid: false,
          error: "Please enter a valid phone number",
          formattedPhone: phoneNumber,
        };
      }

      const parsed = parsePhoneNumber(phoneNumber);
      return {
        isValid: true,
        error: null,
        formattedPhone: parsed ? parsed.formatInternational() : phoneNumber,
      };
    }
  } catch {
    return {
      isValid: false,
      error: "Please enter a valid phone number",
      formattedPhone: phoneNumber,
    };
  }
};

export const formatPhoneForDisplay = (
  phoneNumber: string,
  countryCode?: string
): string => {
  if (!phoneNumber) return "";

  try {
    const parsed = countryCode
      ? parsePhoneNumber(phoneNumber, countryCode as any)
      : parsePhoneNumber(phoneNumber);

    if (parsed) {
      return parsed.formatNational();
    }
  } catch {}

  return phoneNumber;
};

export const sanitizePhoneNumber = (phoneNumber: string): string => {
  return phoneNumber.replace(/[^\d\s\-\(\)\.\+]/g, "");
};

export const getFullPhoneNumber = (
  phoneNumber: string,
  countryCode?: string
): string => {
  if (!phoneNumber) return "";

  try {
    if (countryCode) {
      const parsed = parsePhoneNumber(phoneNumber, countryCode as any);
      if (parsed) {
        return parsed.format("E.164");
      }
    }

    if (phoneNumber.startsWith("+")) {
      return phoneNumber;
    }

    const selectedCountry = countryCode
      ? COUNTRIES.find((c) => c.code === countryCode)
      : null;

    if (selectedCountry && !phoneNumber.startsWith(selectedCountry.dialCode)) {
      const digitsOnly = phoneNumber.replace(/\D/g, "");
      return `${selectedCountry.dialCode}${digitsOnly}`;
    }
  } catch {}

  return phoneNumber;
};

export const getDefaultCountry = (): Country => {
  return COUNTRIES.find((c) => c.code === "US") || COUNTRIES[0];
};

export const detectCountryFromPhone = (phoneNumber: string): string | null => {
  if (!phoneNumber) return null;

  try {
    const parsed = parsePhoneNumber(phoneNumber);
    if (parsed && parsed.country) {
      return parsed.country;
    }
  } catch {
    const cleanNumber = phoneNumber.replace(/\D/g, "");

    for (const country of COUNTRIES) {
      const dialCode = country.dialCode.replace("+", "");
      if (cleanNumber.startsWith(dialCode)) {
        return country.code;
      }
    }
  }

  return null;
};
