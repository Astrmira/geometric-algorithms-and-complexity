"""Build this supplement and check the axiom reports in Checks.lean."""
import argparse
from pathlib import Path
import re
import subprocess
import sys

HERE = Path(__file__).resolve().parent
ALLOWED = {"propext", "Classical.choice", "Quot.sound"}


def verify(output: str) -> None:
    expected = re.findall(r"^#print axioms (\S+)",
                          (HERE / "Checks.lean").read_text(encoding="utf-8"), re.M)
    reports = re.findall(r"'([^']+)' (?:depends on axioms:\s*\[([^\]]*)\]|does not depend on any axioms)",
                         output)
    if not expected or len(expected) != len(reports):
        raise ValueError(f"Expected {len(expected)} axiom reports, found {len(reports)}.")
    for short, (name, values) in zip(expected, reports):
        if name != short and not name.endswith("." + short):
            raise ValueError(f"Expected {short}, got {name}.")
        unexpected = {s.strip() for s in values.split(",") if s.strip()} - ALLOWED
        if unexpected:
            raise ValueError(f"Additional dependencies for {name}: {unexpected}")
    print(f"{len(reports)} declarations checked.")


if __name__ == "__main__":
    sys.stdout.reconfigure(errors="backslashreplace")
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--no-cache", action="store_true", help="skip fetching the Mathlib cache")
    args = parser.parse_args()
    if not args.no_cache:
        modules = (HERE / "mathlib-imports.txt").read_text(encoding="utf-8").splitlines()
        subprocess.run(["lake", "exe", "cache", "get", *modules], cwd=HERE, check=True)
    subprocess.run(["lake", "build", "EpsNetsAnalysis"], cwd=HERE, check=True)
    result = subprocess.run(["lake", "env", "lean", "Checks.lean"], cwd=HERE,
                            stdout=subprocess.PIPE, encoding="utf-8")
    print(result.stdout)
    result.check_returncode()
    verify(result.stdout)
