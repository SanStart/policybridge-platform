#!/usr/bin/env python3
"""
Django Backend Setup Script for Bridgh Platform
───────────────────────────────────────────────
This helper script automates common backend-setup
tasks in local development:

1. Install Python dependencies from requirements.txt
2. Apply database migrations
3. Collect static files
4. (Optionally) load JSON fixtures in backend/fixtures

Run:
    python scripts/django-backend-setup.py
"""

from __future__ import annotations

import os
import subprocess
import sys
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
BACKEND_DIR = BASE_DIR / "backend"
MANAGE_PY = BACKEND_DIR / "manage.py"
REQUIREMENTS = BASE_DIR / "requirements.txt"


def run(cmd: list[str], cwd: Path | None = None) -> None:
    """Execute a command and stream output."""
    print(f"⏳  $ {' '.join(cmd)}")
    subprocess.check_call(cmd, cwd=str(cwd) if cwd else None)


def ensure_virtualenv() -> None:
    if sys.prefix == getattr(sys, "base_prefix", sys.prefix):
        # Not inside venv; warn the user.
        print("⚠️  You are NOT running inside a Python virtual environment.")
        print("    It is strongly recommended to activate one first.\n")


def install_dependencies() -> None:
    if REQUIREMENTS.exists():
        run([sys.executable, "-m", "pip", "install", "-r", str(REQUIREMENTS)])
    else:
        print("📦  requirements.txt not found – skipping dependency install.")


def apply_migrations() -> None:
    if MANAGE_PY.exists():
        run([sys.executable, str(MANAGE_PY), "migrate"], cwd=BACKEND_DIR)
    else:
        print("❗ manage.py not found – are you in the right directory?")


def collect_static() -> None:
    if MANAGE_PY.exists():
        run(
            [
                sys.executable,
                str(MANAGE_PY),
                "collectstatic",
                "--noinput",
            ],
            cwd=BACKEND_DIR,
        )


def load_fixtures() -> None:
    fixtures_dir = BACKEND_DIR / "fixtures"
    if fixtures_dir.exists():
        for fixture in fixtures_dir.glob("*.json"):
            run(
                [sys.executable, str(MANAGE_PY), "loaddata", fixture.name],
                cwd=BACKEND_DIR,
            )
    else:
        print("ℹ️  No fixtures directory found – skipping loaddata.")


def main() -> None:
    print("🚀  Bridgh Django backend setup starting …\n")
    ensure_virtualenv()
    install_dependencies()
    apply_migrations()
    collect_static()
    load_fixtures()
    print("\n✅  Django backend setup complete!")


if __name__ == "__main__":
    try:
        main()
    except subprocess.CalledProcessError as exc:
        print(f"\n❌  Command failed with exit code {exc.returncode}")
        sys.exit(exc.returncode)
