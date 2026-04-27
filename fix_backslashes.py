import os

directory = r"c:\Users\fariza.mavlododova\OneDrive - University of Central Asia\Documents\dashboard\src\pages\algorithms"
files_to_fix = [
    "AdvancedLinkedListVisualizer.jsx",
    "HashingConceptsVisualizer.jsx",
    "TreeTraversalVisualizer.jsx",
    "BSTVisualizer.jsx",
    "DijkstraVisualizer.jsx",
    "MSTVisualizer.jsx",
    "TopologicalSortVisualizer.jsx"
]

for filename in files_to_fix:
    filepath = os.path.join(directory, filename)
    if os.path.exists(filepath):
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Replace \` with `
        content = content.replace("\\`", "`")
        # Replace \$ with $
        content = content.replace("\\$", "$")
        
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Fixed {filename}")
    else:
        print(f"Not found: {filename}")
