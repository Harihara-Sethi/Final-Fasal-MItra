import os

file_path = r"c:\HACKATHON\Fasal-Mitra\prism-paint-lab\src\lib\public-apis.ts"

with open(file_path, 'r', encoding='utf-8') as f:
    lines = f.readlines()

# We want to remove lines from index 874 to 911 (1-indexed lines 875 to 912)
# Let's inspect the content of lines[874] (which corresponds to line 875)
print("Target line 875:", lines[874])
print("Target line 911:", lines[910])

# Slice out the duplicate lines
cleaned_lines = lines[:874] + lines[912:]

with open(file_path, 'w', encoding='utf-8') as f:
    f.writelines(cleaned_lines)

print("Cleanup successfully completed!")
