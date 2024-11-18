import resemblejs from 'resemblejs'
import sharp from 'sharp'

let ifunnyWatermarkBuffer = Buffer.from("UklGRhwKAABXRUJQVlA4WAoAAAAgAAAAiwAAEwAASUNDUKACAAAAAAKgbGNtcwRAAABtbnRyUkdCIFhZWiAH6AALAA8ACQA6ADZhY3NwQVBQTAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA9tYAAQAAAADTLWxjbXMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA1kZXNjAAABIAAAAEBjcHJ0AAABYAAAADZ3dHB0AAABmAAAABRjaGFkAAABrAAAACxyWFlaAAAB2AAAABRiWFlaAAAB7AAAABRnWFlaAAACAAAAABRyVFJDAAACFAAAACBnVFJDAAACFAAAACBiVFJDAAACFAAAACBjaHJtAAACNAAAACRkbW5kAAACWAAAACRkbWRkAAACfAAAACRtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACQAAAAcAEcASQBNAFAAIABiAHUAaQBsAHQALQBpAG4AIABzAFIARwBCbWx1YwAAAAAAAAABAAAADGVuVVMAAAAaAAAAHABQAHUAYgBsAGkAYwAgAEQAbwBtAGEAaQBuAABYWVogAAAAAAAA9tYAAQAAAADTLXNmMzIAAAAAAAEMQgAABd7///MlAAAHkwAA/ZD///uh///9ogAAA9wAAMBuWFlaIAAAAAAAAG+gAAA49QAAA5BYWVogAAAAAAAAJJ8AAA+EAAC2xFhZWiAAAAAAAABilwAAt4cAABjZcGFyYQAAAAAAAwAAAAJmZgAA8qcAAA1ZAAAT0AAACltjaHJtAAAAAAADAAAAAKPXAABUfAAATM0AAJmaAAAmZwAAD1xtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAEcASQBNAFBtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJWUDggVgcAAHAkAJ0BKowAFAA+MRSHQqIhCx23ohABglsALsyoPpHyHmd1d+u/gzlRicdf357pHeYB+rXSI/ab1AftH6RH68+4D0AP1V9V71Of6T/j/Yx/Xz0z/Zb/b39mfavuXH4j+cfhr7zerv7r+rd0Z2Yr61/Xv6N+w/5VcKB6gX4j/K/7L+SP5jce2AD8x/kv+M4wPpx/cvs5+VH8y/sf5bc2H87/wHsB/yT+lf5n+t/k98RH+j/lfyk9t3zb/sv8B8Bv8g/o3+t/tH7193f0OP2FIazAAp4YXBg6P7kyIZZb/acusN07ZH07P1WUSCNkA1YL0BfgpSxzGxVar3zpZFQeclsTd072iWe01DAyth+JIm6aKdibPGx1PhV9JOCPHIZYT59jM7c4esLxEFH/YAD+/8Jsbj/MfsxEp/KLz6nUfYq5FGuB5LlakkP98eRiZzlNKM/Qj3etO6JLRopRdX3a65osBs+uSQMf43P4TlP0l88ghq5G0zBLGtHqQKrhRlFNDz9ri+cvWiCW2NlXoCg7zvTvz/L4FyzaMv88H7HAbP8RG17gkC7yXnb7V9L3PuxBtBoFyPbMfmKASDuUQ6rvuJCw5AvM8fKCf9LT0TswryQcSXK8aNko6QGqPtu1vFMtdNXlp4VTfb1mhHVUQB+SXKXJVNBjJn63yN4MwEinj7t77/qo9fmg7u6fsjn5EpRTKh6jHHJMnL37YOebGVdVCUcSI2+QLL/sUErEtsrLrYRT08nrW42akiFIuq+vuBmsppQ/nF0RmIg+YvRlOp8lax/y7y5agR5AThkUV5j3r8qy7BtN3vb9D/V8gCZfgHyij5rTApCggSDjfE3/1eqClcTzlUK55IrbftOHLDjKuTj+F0WccX44YdgEOSVvz3cb2ifsJ9mWMZtci5W0PwbL99WDlXC7gtVbP/xtKd2YlKBzQHV+8y2iIz5PgE/SKvgJDScLrY0NzU28Vjxsmj9k/PqU6D76CAJfnK+NzFm1HW4ecQ4xptgds8Vjn3LTYPxfrMMY6ENJKD3TolSzgzjr+DiMA/Mn6Z12DQlJoprmCthgNKXb5ioexOGQawn3/2WtV37yUiliDWKKliRXu4NfnWIie0oSJwA/h+1r3NhReX3u/ORB+mqyHGJYImHp24L8aOhP/7RZ/9IhbEQciXkEccPS77OwSzsNJdFSnKIuwnoE0CnsnQb6UnpHYz8wfquKiumOi9CCt3ojRlVTNc4I7M3wO6Gv9MW5DtxIWq0OAVo5UHbfwzDRFW3wzA8CFkjOP+/z/S1NRsz8i98fllaZWbxipIz/gx5zSDbedzO8v/+vf81ZHUD/c194fAj1GetwFuAC54v6rNLVE/mXWaJ8VGbKjxPMLQ1JWaf9JfN5N5v4eyBmkZwMb/OHmtz/Hgj4onxr7Q1Im3diwKkBOEoS4hl7MRlc7QcSxifh5R1nXgWpF87petL+TIWyeo2Gv5K9RFQLZ0CjVLTZ1IcIVXgkhsJNr7c4wWE0gr5VxO4r/BhnrGyR2bAOyasr1L0Sfrht2z+3Q+AZmA6TGa6WPxVfjsKY66v77/Cr73Ses6r7pFYDhyHJAEtRlP1/XjY8XsN1PCPdwdB51ACNVycB84uG7S0e4Bb4g7J5n1sMwCxxBv//r5CFlsPXP1KSkxBxGkKWQV7ifXEaZo0fZB3zAhwDI1RNAVhruNKGJEwMRNRodUMdO0+zgoLnW7I9vXqlv4ZZz55GOKTc2Tuku/d/+TlA/nD5BBfw5yl6pcf65ope/gyKVs5VTD5yGEQVN/2a830FlUigJBRfnH7kFUsf8Y99JbtYP0x5K9qTa+zUlnHIRJ8cfH1yQbf2ADnoLY9BP/E4IukjsivXoNWymwMzCCagZUG0G6a+Xj4dcmHz4Or7fvpgGVcUJ53rY+r10Db5m0PHn9qm3GSQ718ebrYIkgUbwE0Txt+PTr4n0N77ZWvYaj9yIUI9uvQSQZavsUYuh/ZB+LPH2Cc70GeXAl24ZI0vww3lsqOPfRcW4Q2b3COPtFfHvTCNtXMXsDUkuFrzM5fWGUAwDzxI4AmsdlRFqVQY6Tx8eLn06eR4L1YohEwMi1S7xCQNLoA7QCJkGQW+pi5x96BXcuCLWKRjtfI5R5ZDVY4xqnUut02QrbRA/ScL7qHcWfqy95KYHei8zoF6/j5idJmvMN0xpXya+XO73AUFfp+t7o6Z27BqtUiIFjx6JRqLAcyLcuB44u/rpFnL/QBxDcWynVX1aKae7mw7cwyMMTbe0aC4xn2LZE70KjOuguOfB9BzgPA5fffiqerct7/Jp0pzF/29hWRz0Ym9IjZxTexe0//Q250vjEp75zIjueYj7pAQB6bAQ4eqB0Q8QWOu2AZoXytqNYyRrPWDzQ0FWXpeoUCVWhaWkyoNU9z/3rbDnP8qALxsLnsQpbiULAV+QwzcR5h3i+4ML+7Io0g1x8SlIN5rgmRneecDjyDjYCUMBfOxQBUAAvdb2tt4AA2yjFipWAAAAA==", "base64")
let ifunnyWatermark = sharp(ifunnyWatermarkBuffer).png().toBuffer()

export async function isIfunnyImage(image: Buffer | ArrayBuffer | Uint8Array | Uint8ClampedArray, tolerancePercentage: number = 20): Promise<boolean> {
    let img = sharp(image)
    let metadata = await img.metadata()

    if (metadata.width === undefined || metadata.height === undefined) {
        return false
    }

    if (metadata.width < 140 || metadata.height < 20) {
        return false
    }

    let extracted = img.extract({
        left: metadata.width - 140,
        top: metadata.height - 20,
        width: 140,
        height: 20
    })

    let buffer = await extracted.png().toBuffer()

    let diff: resemblejs.ComparisonResult = await new Promise(async (res, rej) => {
        resemblejs(await ifunnyWatermark).compareTo(buffer).ignoreColors().onComplete(res)
    })

    return diff.rawMisMatchPercentage !== undefined && diff.rawMisMatchPercentage < tolerancePercentage
}
