$file = 'c:\Users\Pranav\OneDrive\Desktop\Agile\skillup\backend\prisma\seed.ts'
$lines = Get-Content $file -Encoding UTF8
$before = $lines[0..211]   # lines 1-212 (0-indexed: 0..211)
$after  = $lines[239..($lines.Count-1)]  # lines 240+ (0-indexed: 239..)

$s1code  = "# Array operations`narr = [10, 20, 30, 40, 50]`nprint(arr[2])        # O(1) access`narr.insert(2, 99)    # O(n) insert`n`n# Stack (LIFO)`nstack = []`nstack.append(1)`nstack.append(2)`nprint(stack.pop())`n`n# Queue (FIFO)`nfrom collections import deque`nq = deque()`nq.append('a')`nq.append('b')`nprint(q.popleft())"
$s2code  = "# Merge Sort - O(n log n)`ndef merge_sort(arr):`n    if len(arr) <= 1:`n        return arr`n    mid = len(arr) // 2`n    left = merge_sort(arr[:mid])`n    right = merge_sort(arr[mid:])`n    return merge(left, right)`n`ndef merge(left, right):`n    result, i, j = [], 0, 0`n    while i < len(left) and j < len(right):`n        if left[i] <= right[j]:`n            result.append(left[i]); i += 1`n        else:`n            result.append(right[j]); j += 1`n    return result + left[i:] + right[j:]`n`n# Binary Search - O(log n)`ndef binary_search(arr, target):`n    lo, hi = 0, len(arr) - 1`n    while lo <= hi:`n        mid = (lo + hi) // 2`n        if arr[mid] == target: return mid`n        elif arr[mid] < target: lo = mid + 1`n        else: hi = mid - 1`n    return -1`n`ndata = [3, 1, 4, 1, 5, 9, 2, 6]`nprint(merge_sort(data))`nprint(binary_search([1,2,3,4,5], 3))"

$newBlock = @(
  "  const dsSessions = [",
  "    {",
  "      id: 'sess-ds-1',",
  "      courseId: 'course-ds-1',",
  "      title: 'Introduction to Data Structures',",
  "      order: 1,",
  "      youtubeUrl: 'https://youtu.be/AZjNs6K5lps',",
  "      content: [",
  "        { type: 'text', value: '# Introduction to Data Structures\n\nData structures organise data for efficient access and modification. This session covers arrays, linked lists, stacks, queues, trees, and graphs.\n\n## Big-O Notation\n- O(1) Constant\n- O(log n) Logarithmic\n- O(n) Linear\n- O(n^2) Quadratic' },",
  "        { type: 'code', language: 'python', value: '$($s1code)' },",
  "        { type: 'text', value: '## Key Takeaways\n- Arrays: fast random access O(1), slow insert O(n)\n- Stacks follow LIFO; queues follow FIFO\n- Big-O lets you compare data structures objectively' },",
  "      ],",
  "    },",
  "    {",
  "      id: 'sess-ds-2',",
  "      courseId: 'course-ds-1',",
  "      title: 'Algorithms & Problem Solving',",
  "      order: 2,",
  "      youtubeUrl: 'https://youtu.be/AT14lCXuMKI?list=PLdo5W4Nhv31bbKJzrsKfMpo_grxuLl8LU',",
  "      content: [",
  "        { type: 'text', value: '# Algorithms & Problem Solving\n\nAn algorithm is a step-by-step procedure to solve a problem.\n\n## Sorting Algorithms\n- Bubble Sort: O(n^2) worst-case\n- Merge Sort: O(n log n) guaranteed\n- Quick Sort: O(n log n) average, O(n^2) worst\n\n## Binary Search\nRequires a sorted array. Each step halves the search space: O(log n).' },",
  "        { type: 'code', language: 'python', value: '$($s2code)' },",
  "        { type: 'text', value: '## Key Takeaways\n- Merge Sort guarantees O(n log n) but needs O(n) extra space\n- Binary Search reduces search from O(n) to O(log n)\n- Always analyse time and space complexity before choosing an algorithm' },",
  "      ],",
  "    },",
  "  ];"
)

$combined = $before + $newBlock + $after
Set-Content $file -Value $combined -Encoding UTF8
Write-Host "Done. Total lines: $($combined.Count)"
