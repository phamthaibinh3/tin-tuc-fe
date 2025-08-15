class CommonUtils {
  static isNumber1(number) {
    return number === 1
  }

  static getBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.readAsDataURL(file)
      reader.onload = () => resolve(reader.result)
      reader.onerror = (error) => reject(error)
    })
  }

  static bufferToBase64(buffer) {
    let binary = ''
    let bytes = new Uint8Array(buffer)
    bytes.forEach((b) => (binary += String.fromCharCode(b)))
    return window.btoa(binary)
  }
}

export default CommonUtils
