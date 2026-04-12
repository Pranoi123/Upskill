const fs = require('fs');

const file = 'c:\\Users\\Pranav\\OneDrive\\Desktop\\Agile\\skillup\\backend\\prisma\\seed.ts';
let content = fs.readFileSync(file, 'utf8');

// Find the start/end of the dsSessions block
const startMarker = '  const dsSessions = [';
const endMarker = '  ];\n\n  for (const s of dsSessions)';

const startIdx = content.indexOf(startMarker);
const endIdx   = content.indexOf(endMarker) + '  ];'.length;

if (startIdx === -1 || endIdx === -1) {
  console.error('Markers not found');
  console.log('startIdx:', startIdx, 'endIdx:', endIdx);
  process.exit(1);
}

const s1pyCode = [
  '# Array operations',
  'arr = [10, 20, 30, 40, 50]',
  'print(arr[2])        # O(1) access',
  'arr.insert(2, 99)    # O(n) insert',
  '',
  '# Stack (LIFO)',
  'stack = []',
  'stack.append(1)',
  'stack.append(2)',
  'print(stack.pop())',
  '',
  '# Queue (FIFO)',
  'from collections import deque',
  'q = deque()',
  "q.append('a')",
  "q.append('b')",
  'print(q.popleft())',
].join('\\n');

const s2pyCode = [
  '# Merge Sort - O(n log n)',
  'def merge_sort(arr):',
  '    if len(arr) <= 1:',
  '        return arr',
  '    mid = len(arr) // 2',
  '    left = merge_sort(arr[:mid])',
  '    right = merge_sort(arr[mid:])',
  '    return merge(left, right)',
  '',
  'def merge(left, right):',
  '    result, i, j = [], 0, 0',
  '    while i < len(left) and j < len(right):',
  '        if left[i] <= right[j]:',
  '            result.append(left[i]); i += 1',
  '        else:',
  '            result.append(right[j]); j += 1',
  '    return result + left[i:] + right[j:]',
  '',
  '# Binary Search - O(log n)',
  'def binary_search(arr, target):',
  '    lo, hi = 0, len(arr) - 1',
  '    while lo <= hi:',
  '        mid = (lo + hi) // 2',
  '        if arr[mid] == target: return mid',
  '        elif arr[mid] < target: lo = mid + 1',
  '        else: hi = mid - 1',
  '    return -1',
  '',
  'data = [3, 1, 4, 1, 5, 9, 2, 6]',
  'print(merge_sort(data))',
  'print(binary_search([1,2,3,4,5], 3))',
].join('\\n');

const newBlock = `  const dsSessions = [
    {
      id: 'sess-ds-1',
      courseId: 'course-ds-1',
      title: 'Introduction to Data Structures',
      order: 1,
      youtubeUrl: 'https://youtu.be/AZjNs6K5lps',
      content: [
        { type: 'text', value: '# Introduction to Data Structures\\n\\nData structures organise data for efficient access and modification. This session covers arrays, linked lists, stacks, queues, trees, and graphs.\\n\\n## Big-O Notation\\n- O(1) Constant\\n- O(log n) Logarithmic\\n- O(n) Linear\\n- O(n^2) Quadratic' },
        { type: 'code', language: 'python', value: '${s1pyCode}' },
        { type: 'text', value: '## Key Takeaways\\n- Arrays: fast random access O(1), slow insert O(n)\\n- Stacks follow LIFO; queues follow FIFO\\n- Big-O lets you compare data structures objectively' },
      ],
    },
    {
      id: 'sess-ds-2',
      courseId: 'course-ds-1',
      title: 'Algorithms & Problem Solving',
      order: 2,
      youtubeUrl: 'https://youtu.be/AT14lCXuMKI?list=PLdo5W4Nhv31bbKJzrsKfMpo_grxuLl8LU',
      content: [
        { type: 'text', value: '# Algorithms & Problem Solving\\n\\nAn algorithm is a step-by-step procedure to solve a problem.\\n\\n## Sorting Algorithms\\n- Bubble Sort: O(n^2) worst-case\\n- Merge Sort: O(n log n) guaranteed\\n- Quick Sort: O(n log n) average, O(n^2) worst\\n\\n## Binary Search\\nRequires a sorted array. Each step halves the search space: O(log n).' },
        { type: 'code', language: 'python', value: '${s2pyCode}' },
        { type: 'text', value: '## Key Takeaways\\n- Merge Sort guarantees O(n log n) but needs O(n) extra space\\n- Binary Search reduces search from O(n) to O(log n)\\n- Always analyse time and space complexity before choosing an algorithm' },
      ],
    },
  ]`;

const newContent = content.slice(0, startIdx) + newBlock + content.slice(endIdx);
fs.writeFileSync(file, newContent, 'utf8');
console.log('Done! File written successfully.');
