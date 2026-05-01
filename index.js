class Validator {
  postalCode() {
    return new PostalCodeValidator();
  }

  ipAddress() {
    return new IpAddressValidator();
  }

  user() {
    return new UserValidator();
  }
}

// --------------------
// Postal Code Validator
// --------------------
class PostalCodeValidator {
  constructor() {
    this.min = null;
    this.max = null;
  }

  setPostalCodeLengthConstraint(min, max) {
    this.min = min;
    this.max = max ?? null;
    return this;
  }

  isValid(value) {
    if (typeof value !== 'string') return false;
    if (!value.startsWith('ZIP_')) return false;

    const rest = value.slice(4);

    if (this.min !== null) {
      if (this.max !== null) {
        if (rest.length < this.min || rest.length > this.max) {
          return false;
        }
      } else {
        if (rest.length < this.min) return false;
      }
    }

    return true;
  }
}

// --------------------
// IP Address Validator
// --------------------
class IpAddressValidator {
  constructor() {
    this.min = null;
    this.max = null;
  }

  setIpAddressLengthConstraint(min, max) {
    this.min = min;
    this.max = max ?? null;
    return this;
  }

  isValid(value) {
    if (typeof value !== 'string') return false;

    // Должен начинаться с "27"
    if (!value.startsWith('27')) return false;

    const parts = value.split('.');

    // Проверка структуры IP
    if (parts.length < 4) return false;

    for (const part of parts) {
      if (!/^\d+$/.test(part)) return false;
      const num = Number(part);
      if (num < 0 || num > 255) return false;
    }

    // Проверка длины (всё после "27")
    if (this.min !== null) {
      const rest = value.slice(2); // после "27"

      if (this.max !== null) {
        if (rest.length < this.min || rest.length > this.max) {
          return false;
        }
      } else {
        if (rest.length < this.min) return false;
      }
    }

    return true;
  }
}

// --------------------
// User Validator
// --------------------
class UserValidator {
  constructor() {
    this.schema = {};
  }

  shape(schema) {
    this.schema = schema;
    return this;
  }

  isValid(obj) {
    if (typeof obj !== 'object' || obj === null) return false;

    for (const key of Object.keys(this.schema)) {
      const validator = this.schema[key];
      if (!validator.isValid(obj[key])) {
        return false;
      }
    }

    return true;
  }
}

export default Validator;
