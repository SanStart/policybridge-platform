from django.core.signing import TimestampSigner, BadSignature, SignatureExpired
from django.conf import settings

signer = TimestampSigner(salt="accounts.tokens")


def make_token(value: str) -> str:
	return signer.sign(value)


def validate_token(token: str, max_age: int = 60 * 60 * 24) -> str:
	try:
		return signer.unsign(token, max_age=max_age)
	except (BadSignature, SignatureExpired):
		return ""
