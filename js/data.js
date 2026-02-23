// =============================================
// ALGORITHM DATA
// =============================================
const algorithms = [
  {
    id: 'bubble-sort',
    num: '01',
    icon: '🫧',
    title: 'Bubble Sort',
    shortDesc: 'A simple comparison-based sorting algorithm that repeatedly swaps adjacent elements.',
    tags: ['SORTING', 'COMPARISON'],
    tagColors: ['', 'magenta'],
    timeAvg: 'O(n²)', timeWorst: 'O(n²)', timeBest: 'O(n)',
    space: 'O(1)', stable: 'Yes',
    description: `Bubble Sort is one of the simplest sorting algorithms. It works by repeatedly stepping through the list, comparing adjacent elements, and swapping them if they're in the wrong order. The pass through the list is repeated until no swaps are needed, which means the list is sorted. The algorithm gets its name because smaller elements "bubble" to the top of the list with each iteration.`,
    steps: [
      'Start from the first element and compare it with the next element.',
      'If the current element is greater than the next, swap them.',
      'Move to the next pair and repeat the comparison.',
      'After each full pass, the largest unsorted element is in its correct position.',
      'Repeat until no swaps occur in a complete pass.'
    ],
    animationType: 'sorting',
    python: `<span class="cm"># Bubble Sort in Python</span>
<span class="kw">def</span> <span class="fn">bubble_sort</span>(arr: <span class="tp">list</span>) -> <span class="tp">list</span>:
    n = <span class="fn">len</span>(arr)
    <span class="kw">for</span> i <span class="kw">in</span> <span class="fn">range</span>(n):
        swapped = <span class="kw">False</span>
        <span class="kw">for</span> j <span class="kw">in</span> <span class="fn">range</span>(<span class="num">0</span>, n - i - <span class="num">1</span>):
            <span class="kw">if</span> arr[j] > arr[j + <span class="num">1</span>]:
                arr[j], arr[j + <span class="num">1</span>] = arr[j + <span class="num">1</span>], arr[j]
                swapped = <span class="kw">True</span>
        <span class="kw">if not</span> swapped:
            <span class="kw">break</span>  <span class="cm"># Optimized: stop if no swap occurred</span>
    <span class="kw">return</span> arr

<span class="cm"># Example usage</span>
data = [<span class="num">64</span>, <span class="num">34</span>, <span class="num">25</span>, <span class="num">12</span>, <span class="num">22</span>, <span class="num">11</span>, <span class="num">90</span>]
<span class="fn">print</span>(<span class="str">"Sorted:"</span>, <span class="fn">bubble_sort</span>(data))`,

    csharp: `<span class="cm">// Bubble Sort in C#</span>
<span class="kw">public static</span> <span class="tp">int</span>[] <span class="fn">BubbleSort</span>(<span class="tp">int</span>[] arr)
{
    <span class="tp">int</span> n = arr.Length;
    <span class="kw">for</span> (<span class="tp">int</span> i = <span class="num">0</span>; i < n - <span class="num">1</span>; i++)
    {
        <span class="tp">bool</span> swapped = <span class="kw">false</span>;
        <span class="kw">for</span> (<span class="tp">int</span> j = <span class="num">0</span>; j < n - i - <span class="num">1</span>; j++)
        {
            <span class="kw">if</span> (arr[j] > arr[j + <span class="num">1</span>])
            {
                <span class="cm">// Swap elements</span>
                (arr[j], arr[j + <span class="num">1</span>]) = (arr[j + <span class="num">1</span>], arr[j]);
                swapped = <span class="kw">true</span>;
            }
        }
        <span class="kw">if</span> (!swapped) <span class="kw">break</span>; <span class="cm">// Optimized early exit</span>
    }
    <span class="kw">return</span> arr;
}

<span class="cm">// Example usage</span>
<span class="tp">int</span>[] data = { <span class="num">64</span>, <span class="num">34</span>, <span class="num">25</span>, <span class="num">12</span>, <span class="num">22</span>, <span class="num">11</span>, <span class="num">90</span> };
<span class="tp">int</span>[] sorted = <span class="fn">BubbleSort</span>(data);
Console.<span class="fn">WriteLine</span>(<span class="str">$"Sorted: {string.Join(", ", sorted)}"</span>);`
  },

  {
    id: 'binary-search',
    num: '02',
    icon: '🔍',
    title: 'Binary Search',
    shortDesc: 'Efficiently finds a target value in a sorted array by halving the search range.',
    tags: ['SEARCHING', 'DIVIDE & CONQUER'],
    tagColors: ['yellow', ''],
    timeAvg: 'O(log n)', timeWorst: 'O(log n)', timeBest: 'O(1)',
    space: 'O(1)', stable: 'N/A',
    description: `Binary Search is a highly efficient search algorithm that works on sorted arrays. It repeatedly divides the search interval in half. If the target value is less than the middle element, the search continues in the lower half; otherwise, it continues in the upper half. This process reduces the time complexity from O(n) linear search to O(log n), making it one of the most fundamental algorithms in computer science.`,
    steps: [
      'Set low = 0 and high = length - 1 as the search boundaries.',
      'Calculate mid = (low + high) / 2.',
      'If arr[mid] == target, return mid (found!).',
      'If arr[mid] < target, set low = mid + 1 (search right half).',
      'If arr[mid] > target, set high = mid - 1 (search left half).',
      'Repeat until low > high (not found).'
    ],
    animationType: 'binary-search',
    python: `<span class="cm"># Binary Search in Python</span>
<span class="kw">def</span> <span class="fn">binary_search</span>(arr: <span class="tp">list</span>, target: <span class="tp">int</span>) -> <span class="tp">int</span>:
    low, high = <span class="num">0</span>, <span class="fn">len</span>(arr) - <span class="num">1</span>
    
    <span class="kw">while</span> low <= high:
        mid = (low + high) // <span class="num">2</span>
        
        <span class="kw">if</span> arr[mid] == target:
            <span class="kw">return</span> mid        <span class="cm"># Target found</span>
        <span class="kw">elif</span> arr[mid] < target:
            low = mid + <span class="num">1</span>    <span class="cm"># Search right half</span>
        <span class="kw">else</span>:
            high = mid - <span class="num">1</span>   <span class="cm"># Search left half</span>
    
    <span class="kw">return</span> -<span class="num">1</span>  <span class="cm"># Target not found</span>

<span class="cm"># Example usage</span>
data = [<span class="num">2</span>, <span class="num">5</span>, <span class="num">8</span>, <span class="num">12</span>, <span class="num">16</span>, <span class="num">23</span>, <span class="num">38</span>, <span class="num">42</span>, <span class="num">55</span>, <span class="num">72</span>]
idx = <span class="fn">binary_search</span>(data, <span class="num">23</span>)
<span class="fn">print</span>(<span class="str">f"Found at index: {idx}"</span>)  <span class="cm"># Output: 5</span>`,

    csharp: `<span class="cm">// Binary Search in C#</span>
<span class="kw">public static</span> <span class="tp">int</span> <span class="fn">BinarySearch</span>(<span class="tp">int</span>[] arr, <span class="tp">int</span> target)
{
    <span class="tp">int</span> low = <span class="num">0</span>, high = arr.Length - <span class="num">1</span>;
    
    <span class="kw">while</span> (low <= high)
    {
        <span class="tp">int</span> mid = low + (high - low) / <span class="num">2</span>; <span class="cm">// Avoid overflow</span>
        
        <span class="kw">if</span> (arr[mid] == target)
            <span class="kw">return</span> mid;         <span class="cm">// Target found</span>
        <span class="kw">else if</span> (arr[mid] < target)
            low = mid + <span class="num">1</span>;      <span class="cm">// Search right half</span>
        <span class="kw">else</span>
            high = mid - <span class="num">1</span>;     <span class="cm">// Search left half</span>
    }
    <span class="kw">return</span> -<span class="num">1</span>; <span class="cm">// Not found</span>
}

<span class="cm">// Usage</span>
<span class="tp">int</span>[] data = { <span class="num">2</span>, <span class="num">5</span>, <span class="num">8</span>, <span class="num">12</span>, <span class="num">16</span>, <span class="num">23</span>, <span class="num">38</span>, <span class="num">42</span> };
<span class="tp">int</span> index = <span class="fn">BinarySearch</span>(data, <span class="num">23</span>);
Console.<span class="fn">WriteLine</span>(<span class="str">$"Found at index: {index}"</span>);`
  },

  {
    id: 'merge-sort',
    num: '03',
    icon: '🔀',
    title: 'Merge Sort',
    shortDesc: 'A divide-and-conquer algorithm that splits, sorts, and merges arrays recursively.',
    tags: ['SORTING', 'RECURSION'],
    tagColors: ['', 'yellow'],
    timeAvg: 'O(n log n)', timeWorst: 'O(n log n)', timeBest: 'O(n log n)',
    space: 'O(n)', stable: 'Yes',
    description: `Merge Sort is an efficient, general-purpose, comparison-based sorting algorithm. It uses a divide-and-conquer approach: the array is divided into two halves, each half is sorted recursively, and then the two sorted halves are merged back together. Merge Sort guarantees O(n log n) performance in all cases and is stable, preserving the relative order of equal elements. It's widely used in practice and forms the basis of many language standard library sort functions.`,
    steps: [
      'Divide the array into two equal halves recursively.',
      'Continue dividing until each sub-array has one element.',
      'Begin merging: compare the first elements of two sub-arrays.',
      'Place the smaller element into the result array.',
      'Repeat until one sub-array is exhausted, then append the rest.',
      'Return the fully merged and sorted array.'
    ],
    animationType: 'sorting',
    python: `<span class="cm"># Merge Sort in Python</span>
<span class="kw">def</span> <span class="fn">merge_sort</span>(arr: <span class="tp">list</span>) -> <span class="tp">list</span>:
    <span class="kw">if</span> <span class="fn">len</span>(arr) <= <span class="num">1</span>:
        <span class="kw">return</span> arr
    
    mid = <span class="fn">len</span>(arr) // <span class="num">2</span>
    left  = <span class="fn">merge_sort</span>(arr[:mid])
    right = <span class="fn">merge_sort</span>(arr[mid:])
    
    <span class="kw">return</span> <span class="fn">merge</span>(left, right)

<span class="kw">def</span> <span class="fn">merge</span>(left: <span class="tp">list</span>, right: <span class="tp">list</span>) -> <span class="tp">list</span>:
    result = []
    i = j = <span class="num">0</span>
    
    <span class="kw">while</span> i < <span class="fn">len</span>(left) <span class="kw">and</span> j < <span class="fn">len</span>(right):
        <span class="kw">if</span> left[i] <= right[j]:
            result.<span class="fn">append</span>(left[i])
            i += <span class="num">1</span>
        <span class="kw">else</span>:
            result.<span class="fn">append</span>(right[j])
            j += <span class="num">1</span>
    
    result.<span class="fn">extend</span>(left[i:])
    result.<span class="fn">extend</span>(right[j:])
    <span class="kw">return</span> result

data = [<span class="num">38</span>, <span class="num">27</span>, <span class="num">43</span>, <span class="num">3</span>, <span class="num">9</span>, <span class="num">82</span>, <span class="num">10</span>]
<span class="fn">print</span>(<span class="fn">merge_sort</span>(data))`,

    csharp: `<span class="cm">// Merge Sort in C#</span>
<span class="kw">public static</span> <span class="tp">int</span>[] <span class="fn">MergeSort</span>(<span class="tp">int</span>[] arr)
{
    <span class="kw">if</span> (arr.Length <= <span class="num">1</span>) <span class="kw">return</span> arr;
    
    <span class="tp">int</span> mid = arr.Length / <span class="num">2</span>;
    <span class="tp">int</span>[] left  = <span class="fn">MergeSort</span>(arr[..<span class="num">mid</span>]);
    <span class="tp">int</span>[] right = <span class="fn">MergeSort</span>(arr[<span class="num">mid</span>..]);
    <span class="kw">return</span> <span class="fn">Merge</span>(left, right);
}

<span class="kw">private static</span> <span class="tp">int</span>[] <span class="fn">Merge</span>(<span class="tp">int</span>[] left, <span class="tp">int</span>[] right)
{
    <span class="tp">int</span>[] result = <span class="kw">new</span> <span class="tp">int</span>[left.Length + right.Length];
    <span class="tp">int</span> i = <span class="num">0</span>, j = <span class="num">0</span>, k = <span class="num">0</span>;
    
    <span class="kw">while</span> (i < left.Length && j < right.Length)
        result[k++] = left[i] <= right[j] ? left[i++] : right[j++];
    
    <span class="kw">while</span> (i < left.Length)  result[k++] = left[i++];
    <span class="kw">while</span> (j < right.Length) result[k++] = right[j++];
    
    <span class="kw">return</span> result;
}`
  },

  {
    id: 'quick-sort',
    num: '04',
    icon: '⚡',
    title: 'Quick Sort',
    shortDesc: 'A fast divide-and-conquer sort that partitions arrays around a pivot element.',
    tags: ['SORTING', 'DIVIDE & CONQUER'],
    tagColors: ['', ''],
    timeAvg: 'O(n log n)', timeWorst: 'O(n²)', timeBest: 'O(n log n)',
    space: 'O(log n)', stable: 'No',
    description: `Quick Sort is one of the most efficient sorting algorithms in practice. It selects a "pivot" element and partitions the other elements into two sub-arrays — those less than the pivot and those greater. The sub-arrays are then sorted recursively. Despite its O(n²) worst case, its average performance is O(n log n) and it has excellent cache performance due to in-place sorting. Most standard library sort implementations are based on Quicksort or its variants.`,
    steps: [
      'Choose a pivot element (e.g., the last element).',
      'Partition: move elements smaller than pivot to the left, larger to the right.',
      'Place the pivot in its final sorted position.',
      'Recursively apply Quick Sort to the left sub-array.',
      'Recursively apply Quick Sort to the right sub-array.',
      'Base case: arrays of size 0 or 1 are already sorted.'
    ],
    animationType: 'sorting',
    python: `<span class="cm"># Quick Sort in Python</span>
<span class="kw">def</span> <span class="fn">quick_sort</span>(arr: <span class="tp">list</span>, low: <span class="tp">int</span> = <span class="num">0</span>, high: <span class="tp">int</span> = <span class="kw">None</span>) -> <span class="tp">list</span>:
    <span class="kw">if</span> high <span class="kw">is None</span>:
        high = <span class="fn">len</span>(arr) - <span class="num">1</span>
    
    <span class="kw">if</span> low < high:
        pi = <span class="fn">partition</span>(arr, low, high)
        <span class="fn">quick_sort</span>(arr, low, pi - <span class="num">1</span>)
        <span class="fn">quick_sort</span>(arr, pi + <span class="num">1</span>, high)
    <span class="kw">return</span> arr

<span class="kw">def</span> <span class="fn">partition</span>(arr: <span class="tp">list</span>, low: <span class="tp">int</span>, high: <span class="tp">int</span>) -> <span class="tp">int</span>:
    pivot = arr[high]
    i = low - <span class="num">1</span>
    
    <span class="kw">for</span> j <span class="kw">in</span> <span class="fn">range</span>(low, high):
        <span class="kw">if</span> arr[j] <= pivot:
            i += <span class="num">1</span>
            arr[i], arr[j] = arr[j], arr[i]
    
    arr[i + <span class="num">1</span>], arr[high] = arr[high], arr[i + <span class="num">1</span>]
    <span class="kw">return</span> i + <span class="num">1</span>

data = [<span class="num">10</span>, <span class="num">7</span>, <span class="num">8</span>, <span class="num">9</span>, <span class="num">1</span>, <span class="num">5</span>]
<span class="fn">print</span>(<span class="fn">quick_sort</span>(data))`,

    csharp: `<span class="cm">// Quick Sort in C#</span>
<span class="kw">public static void</span> <span class="fn">QuickSort</span>(<span class="tp">int</span>[] arr, <span class="tp">int</span> low, <span class="tp">int</span> high)
{
    <span class="kw">if</span> (low < high)
    {
        <span class="tp">int</span> pi = <span class="fn">Partition</span>(arr, low, high);
        <span class="fn">QuickSort</span>(arr, low, pi - <span class="num">1</span>);
        <span class="fn">QuickSort</span>(arr, pi + <span class="num">1</span>, high);
    }
}

<span class="kw">private static</span> <span class="tp">int</span> <span class="fn">Partition</span>(<span class="tp">int</span>[] arr, <span class="tp">int</span> low, <span class="tp">int</span> high)
{
    <span class="tp">int</span> pivot = arr[high];
    <span class="tp">int</span> i = low - <span class="num">1</span>;
    
    <span class="kw">for</span> (<span class="tp">int</span> j = low; j < high; j++)
    {
        <span class="kw">if</span> (arr[j] <= pivot)
        {
            i++;
            (arr[i], arr[j]) = (arr[j], arr[i]);
        }
    }
    (arr[i + <span class="num">1</span>], arr[high]) = (arr[high], arr[i + <span class="num">1</span>]);
    <span class="kw">return</span> i + <span class="num">1</span>;
}`
  },

  {
    id: 'bfs',
    num: '05',
    icon: '🌐',
    title: 'Breadth-First Search',
    shortDesc: 'Explores a graph level by level using a queue, finding shortest paths.',
    tags: ['GRAPH', 'TRAVERSAL'],
    tagColors: ['yellow', 'magenta'],
    timeAvg: 'O(V + E)', timeWorst: 'O(V + E)', timeBest: 'O(1)',
    space: 'O(V)', stable: 'N/A',
    description: `Breadth-First Search (BFS) is a graph traversal algorithm that explores vertices level by level. Starting from a source vertex, it visits all neighbors at the current depth before moving to vertices at the next depth level. BFS uses a queue data structure. It guarantees finding the shortest path (in terms of edges) in an unweighted graph, making it essential for networking problems, shortest path finding, and web crawling.`,
    steps: [
      'Start by enqueuing the source node and marking it as visited.',
      'Dequeue a node from the front of the queue.',
      'Process the node (e.g., check if it is the target).',
      'Enqueue all unvisited neighbors and mark them as visited.',
      'Repeat steps 2–4 until the queue is empty.',
      'If target was not found, it is not reachable from the source.'
    ],
    animationType: 'graph',
    python: `<span class="cm"># Breadth-First Search in Python</span>
<span class="kw">from</span> collections <span class="kw">import</span> deque

<span class="kw">def</span> <span class="fn">bfs</span>(graph: <span class="tp">dict</span>, start: <span class="tp">str</span>) -> <span class="tp">list</span>:
    visited = <span class="fn">set</span>()
    queue   = <span class="fn">deque</span>([start])
    result  = []
    
    visited.<span class="fn">add</span>(start)
    
    <span class="kw">while</span> queue:
        node = queue.<span class="fn">popleft</span>()
        result.<span class="fn">append</span>(node)
        
        <span class="kw">for</span> neighbor <span class="kw">in</span> graph[node]:
            <span class="kw">if</span> neighbor <span class="kw">not in</span> visited:
                visited.<span class="fn">add</span>(neighbor)
                queue.<span class="fn">append</span>(neighbor)
    
    <span class="kw">return</span> result

<span class="cm"># Graph as adjacency list</span>
graph = {
    <span class="str">'A'</span>: [<span class="str">'B'</span>, <span class="str">'C'</span>],
    <span class="str">'B'</span>: [<span class="str">'A'</span>, <span class="str">'D'</span>, <span class="str">'E'</span>],
    <span class="str">'C'</span>: [<span class="str">'A'</span>, <span class="str">'F'</span>],
    <span class="str">'D'</span>: [<span class="str">'B'</span>], <span class="str">'E'</span>: [<span class="str">'B'</span>], <span class="str">'F'</span>: [<span class="str">'C'</span>]
}
<span class="fn">print</span>(<span class="fn">bfs</span>(graph, <span class="str">'A'</span>))  <span class="cm"># ['A', 'B', 'C', 'D', 'E', 'F']</span>`,

    csharp: `<span class="cm">// Breadth-First Search in C#</span>
<span class="kw">public static</span> <span class="tp">List&lt;string&gt;</span> <span class="fn">BFS</span>(
    <span class="tp">Dictionary&lt;string, List&lt;string&gt;&gt;</span> graph, <span class="tp">string</span> start)
{
    <span class="tp">var</span> visited = <span class="kw">new</span> <span class="tp">HashSet&lt;string&gt;</span>();
    <span class="tp">var</span> queue   = <span class="kw">new</span> <span class="tp">Queue&lt;string&gt;</span>();
    <span class="tp">var</span> result  = <span class="kw">new</span> <span class="tp">List&lt;string&gt;</span>();
    
    queue.<span class="fn">Enqueue</span>(start);
    visited.<span class="fn">Add</span>(start);
    
    <span class="kw">while</span> (queue.Count > <span class="num">0</span>)
    {
        <span class="tp">string</span> node = queue.<span class="fn">Dequeue</span>();
        result.<span class="fn">Add</span>(node);
        
        <span class="kw">foreach</span> (<span class="tp">string</span> neighbor <span class="kw">in</span> graph[node])
        {
            <span class="kw">if</span> (!visited.<span class="fn">Contains</span>(neighbor))
            {
                visited.<span class="fn">Add</span>(neighbor);
                queue.<span class="fn">Enqueue</span>(neighbor);
            }
        }
    }
    <span class="kw">return</span> result;
}`
  },

  {
    id: 'dfs',
    num: '06',
    icon: '🌳',
    title: 'Depth-First Search',
    shortDesc: 'Explores as far as possible along each branch before backtracking.',
    tags: ['GRAPH', 'RECURSION'],
    tagColors: ['yellow', 'magenta'],
    timeAvg: 'O(V + E)', timeWorst: 'O(V + E)', timeBest: 'O(1)',
    space: 'O(V)', stable: 'N/A',
    description: `Depth-First Search (DFS) is a graph traversal algorithm that explores as far as possible along each branch before backtracking. It uses a stack (either explicitly or via recursion). DFS is used for topological sorting, finding connected components, solving mazes, detecting cycles, and many other graph problems. Unlike BFS, DFS does not guarantee shortest paths but has lower memory usage.`,
    steps: [
      'Start at the source node and mark it as visited.',
      'Explore the first unvisited neighbor recursively.',
      'Continue going deeper until a dead end (no unvisited neighbors).',
      'Backtrack to the previous node and try the next unvisited neighbor.',
      'Continue until all reachable nodes are visited.',
      'The call stack naturally handles the backtracking.'
    ],
    animationType: 'graph',
    python: `<span class="cm"># Depth-First Search in Python (Recursive)</span>
<span class="kw">def</span> <span class="fn">dfs</span>(graph: <span class="tp">dict</span>, node: <span class="tp">str</span>, 
        visited: <span class="tp">set</span> = <span class="kw">None</span>, result: <span class="tp">list</span> = <span class="kw">None</span>) -> <span class="tp">list</span>:
    <span class="kw">if</span> visited <span class="kw">is None</span>: visited = <span class="fn">set</span>()
    <span class="kw">if</span> result  <span class="kw">is None</span>: result  = []
    
    visited.<span class="fn">add</span>(node)
    result.<span class="fn">append</span>(node)
    
    <span class="kw">for</span> neighbor <span class="kw">in</span> graph[node]:
        <span class="kw">if</span> neighbor <span class="kw">not in</span> visited:
            <span class="fn">dfs</span>(graph, neighbor, visited, result)
    
    <span class="kw">return</span> result

<span class="cm"># Iterative DFS using explicit stack</span>
<span class="kw">def</span> <span class="fn">dfs_iterative</span>(graph: <span class="tp">dict</span>, start: <span class="tp">str</span>) -> <span class="tp">list</span>:
    visited, stack, result = <span class="fn">set</span>(), [start], []
    <span class="kw">while</span> stack:
        node = stack.<span class="fn">pop</span>()
        <span class="kw">if</span> node <span class="kw">not in</span> visited:
            visited.<span class="fn">add</span>(node)
            result.<span class="fn">append</span>(node)
            stack.<span class="fn">extend</span>(graph[node])
    <span class="kw">return</span> result`,

    csharp: `<span class="cm">// Depth-First Search in C# (Iterative)</span>
<span class="kw">public static</span> <span class="tp">List&lt;string&gt;</span> <span class="fn">DFS</span>(
    <span class="tp">Dictionary&lt;string, List&lt;string&gt;&gt;</span> graph, <span class="tp">string</span> start)
{
    <span class="tp">var</span> visited = <span class="kw">new</span> <span class="tp">HashSet&lt;string&gt;</span>();
    <span class="tp">var</span> stack   = <span class="kw">new</span> <span class="tp">Stack&lt;string&gt;</span>();
    <span class="tp">var</span> result  = <span class="kw">new</span> <span class="tp">List&lt;string&gt;</span>();
    
    stack.<span class="fn">Push</span>(start);
    
    <span class="kw">while</span> (stack.Count > <span class="num">0</span>)
    {
        <span class="tp">string</span> node = stack.<span class="fn">Pop</span>();
        
        <span class="kw">if</span> (visited.<span class="fn">Contains</span>(node)) <span class="kw">continue</span>;
        
        visited.<span class="fn">Add</span>(node);
        result.<span class="fn">Add</span>(node);
        
        <span class="kw">foreach</span> (<span class="tp">string</span> neighbor <span class="kw">in</span> graph[node])
            <span class="kw">if</span> (!visited.<span class="fn">Contains</span>(neighbor))
                stack.<span class="fn">Push</span>(neighbor);
    }
    <span class="kw">return</span> result;
}`
  },

  {
    id: 'dijkstra',
    num: '07',
    icon: '🗺️',
    title: "Dijkstra's Algorithm",
    shortDesc: 'Finds the shortest paths from a source to all vertices in a weighted graph.',
    tags: ['GRAPH', 'SHORTEST PATH'],
    tagColors: ['yellow', ''],
    timeAvg: 'O((V+E) log V)', timeWorst: 'O(V²)', timeBest: 'O(E log V)',
    space: 'O(V)', stable: 'N/A',
    description: `Dijkstra's Algorithm finds the shortest path from a single source vertex to all other vertices in a graph with non-negative edge weights. It uses a greedy approach with a priority queue (min-heap). At each step, it selects the unvisited vertex with the smallest known distance, updates the distances to its neighbors, and marks it as visited. It's widely used in GPS navigation, network routing protocols, and pathfinding in games.`,
    steps: [
      'Initialize distances: 0 for source, ∞ for all others.',
      'Add source to a priority queue with distance 0.',
      'Extract the vertex with minimum distance from the queue.',
      'For each unvisited neighbor, calculate the potential new distance.',
      'If the new distance is shorter, update it and add to the queue.',
      'Repeat until the queue is empty or target is reached.'
    ],
    animationType: 'graph',
    python: `<span class="cm"># Dijkstra's Algorithm in Python</span>
<span class="kw">import</span> heapq

<span class="kw">def</span> <span class="fn">dijkstra</span>(graph: <span class="tp">dict</span>, start: <span class="tp">str</span>) -> <span class="tp">dict</span>:
    dist    = {node: <span class="fn">float</span>(<span class="str">'inf'</span>) <span class="kw">for</span> node <span class="kw">in</span> graph}
    dist[start] = <span class="num">0</span>
    heap    = [(<span class="num">0</span>, start)]
    visited = <span class="fn">set</span>()
    
    <span class="kw">while</span> heap:
        d, node = heapq.<span class="fn">heappop</span>(heap)
        <span class="kw">if</span> node <span class="kw">in</span> visited: <span class="kw">continue</span>
        visited.<span class="fn">add</span>(node)
        
        <span class="kw">for</span> neighbor, weight <span class="kw">in</span> graph[node]:
            new_dist = d + weight
            <span class="kw">if</span> new_dist < dist[neighbor]:
                dist[neighbor] = new_dist
                heapq.<span class="fn">heappush</span>(heap, (new_dist, neighbor))
    
    <span class="kw">return</span> dist

<span class="cm"># Graph: {node: [(neighbor, weight), ...]}</span>
graph = {<span class="str">'A'</span>: [(<span class="str">'B'</span>,<span class="num">4</span>),(<span class="str">'C'</span>,<span class="num">2</span>)], <span class="str">'B'</span>: [(<span class="str">'D'</span>,<span class="num">3</span>)],
         <span class="str">'C'</span>: [(<span class="str">'B'</span>,<span class="num">1</span>),(<span class="str">'D'</span>,<span class="num">5</span>)], <span class="str">'D'</span>: []}
<span class="fn">print</span>(<span class="fn">dijkstra</span>(graph, <span class="str">'A'</span>))`,

    csharp: `<span class="cm">// Dijkstra's Algorithm in C#</span>
<span class="kw">public static</span> <span class="tp">Dictionary&lt;string, int&gt;</span> <span class="fn">Dijkstra</span>(
    <span class="tp">Dictionary&lt;string, List&lt;(string, int)&gt;&gt;</span> graph, <span class="tp">string</span> start)
{
    <span class="tp">var</span> dist    = graph.Keys.<span class="fn">ToDictionary</span>(k => k, _ => <span class="tp">int</span>.MaxValue);
    <span class="tp">var</span> visited = <span class="kw">new</span> <span class="tp">HashSet&lt;string&gt;</span>();
    <span class="tp">var</span> pq      = <span class="kw">new</span> <span class="tp">PriorityQueue&lt;string, int&gt;</span>();
    
    dist[start] = <span class="num">0</span>;
    pq.<span class="fn">Enqueue</span>(start, <span class="num">0</span>);
    
    <span class="kw">while</span> (pq.Count > <span class="num">0</span>)
    {
        <span class="tp">string</span> node = pq.<span class="fn">Dequeue</span>();
        <span class="kw">if</span> (visited.<span class="fn">Contains</span>(node)) <span class="kw">continue</span>;
        visited.<span class="fn">Add</span>(node);
        
        <span class="kw">foreach</span> (<span class="tp">var</span> (neighbor, weight) <span class="kw">in</span> graph[node])
        {
            <span class="tp">int</span> newDist = dist[node] + weight;
            <span class="kw">if</span> (newDist < dist[neighbor])
            {
                dist[neighbor] = newDist;
                pq.<span class="fn">Enqueue</span>(neighbor, newDist);
            }
        }
    }
    <span class="kw">return</span> dist;
}`
  },

  {
    id: 'hash-table',
    num: '08',
    icon: '#️⃣',
    title: 'Hash Table',
    shortDesc: 'A data structure for lightning-fast O(1) average-case key-value lookups.',
    tags: ['DATA STRUCTURE', 'HASHING'],
    tagColors: ['magenta', 'yellow'],
    timeAvg: 'O(1)', timeWorst: 'O(n)', timeBest: 'O(1)',
    space: 'O(n)', stable: 'N/A',
    description: `A Hash Table (or Hash Map) is a data structure that implements an associative array, mapping keys to values using a hash function. The hash function converts a key into an array index, enabling O(1) average-time insertions, deletions, and lookups. Collisions (two keys mapping to the same index) are handled using chaining or open addressing. Hash tables power dictionaries in Python, HashMap in Java, and Dictionary in C#.`,
    steps: [
      'Choose a hash function that maps keys to array indices.',
      'To insert: compute hash(key), store (key, value) at that index.',
      'To search: compute hash(key), check that index for the key.',
      'Handle collisions via chaining (linked list at each bucket) or probing.',
      'Load factor = items / capacity; resize when it exceeds threshold (~0.75).',
      'Rehash all entries when resizing to maintain performance.'
    ],
    animationType: 'hash',
    python: `<span class="cm"># Hash Table Implementation in Python</span>
<span class="kw">class</span> <span class="tp">HashTable</span>:
    <span class="kw">def</span> <span class="fn">__init__</span>(self, size: <span class="tp">int</span> = <span class="num">16</span>):
        self.size    = size
        self.buckets = [[] <span class="kw">for</span> _ <span class="kw">in</span> <span class="fn">range</span>(size)]
    
    <span class="kw">def</span> <span class="fn">_hash</span>(self, key: <span class="tp">str</span>) -> <span class="tp">int</span>:
        <span class="kw">return</span> <span class="fn">hash</span>(key) % self.size
    
    <span class="kw">def</span> <span class="fn">put</span>(self, key: <span class="tp">str</span>, value) -> <span class="kw">None</span>:
        idx    = self.<span class="fn">_hash</span>(key)
        bucket = self.buckets[idx]
        <span class="kw">for</span> i, (k, v) <span class="kw">in</span> <span class="fn">enumerate</span>(bucket):
            <span class="kw">if</span> k == key:
                bucket[i] = (key, value)
                <span class="kw">return</span>
        bucket.<span class="fn">append</span>((key, value))
    
    <span class="kw">def</span> <span class="fn">get</span>(self, key: <span class="tp">str</span>):
        idx = self.<span class="fn">_hash</span>(key)
        <span class="kw">for</span> k, v <span class="kw">in</span> self.buckets[idx]:
            <span class="kw">if</span> k == key: <span class="kw">return</span> v
        <span class="kw">return None</span>

ht = <span class="fn">HashTable</span>()
ht.<span class="fn">put</span>(<span class="str">"name"</span>, <span class="str">"Alice"</span>)
<span class="fn">print</span>(ht.<span class="fn">get</span>(<span class="str">"name"</span>))  <span class="cm"># Alice</span>`,

    csharp: `<span class="cm">// Hash Table Usage in C#</span>
<span class="cm">// C# provides Dictionary&lt;TKey, TValue&gt; as a built-in hash table</span>
<span class="tp">var</span> hashTable = <span class="kw">new</span> <span class="tp">Dictionary&lt;string, int&gt;</span>();

<span class="cm">// Insert O(1) amortized</span>
hashTable[<span class="str">"alice"</span>] = <span class="num">92</span>;
hashTable[<span class="str">"bob"</span>]   = <span class="num">87</span>;
hashTable[<span class="str">"carol"</span>] = <span class="num">95</span>;

<span class="cm">// Lookup O(1) average</span>
<span class="kw">if</span> (hashTable.<span class="fn">TryGetValue</span>(<span class="str">"alice"</span>, <span class="kw">out</span> <span class="tp">int</span> score))
    Console.<span class="fn">WriteLine</span>(<span class="str">$"Alice's score: {score}"</span>);

<span class="cm">// Delete O(1) average</span>
hashTable.<span class="fn">Remove</span>(<span class="str">"bob"</span>);

<span class="cm">// Custom hash table implementation</span>
<span class="kw">public class</span> <span class="tp">SimpleHashTable&lt;TKey, TValue&gt;</span>
{
    <span class="kw">private readonly</span> <span class="tp">LinkedList&lt;(TKey, TValue)&gt;</span>[] _buckets;
    <span class="kw">private readonly</span> <span class="tp">int</span> _size;
    
    <span class="kw">public</span> <span class="fn">SimpleHashTable</span>(<span class="tp">int</span> size = <span class="num">16</span>)
    { _size = size; _buckets = <span class="kw">new</span> LinkedList&lt;(TKey, TValue)&gt;[size]; }
    
    <span class="kw">public void</span> <span class="fn">Put</span>(<span class="tp">TKey</span> key, <span class="tp">TValue</span> value)
    { <span class="tp">int</span> idx = Math.<span class="fn">Abs</span>(key.GetHashCode() % _size);
      _buckets[idx] ??= <span class="kw">new</span>(); _buckets[idx].<span class="fn">AddLast</span>((key, value)); }
}`
  },

  {
    id: 'fibonacci-dp',
    num: '09',
    icon: '🐚',
    title: 'Dynamic Programming',
    shortDesc: 'Solves complex problems by breaking them into overlapping subproblems.',
    tags: ['OPTIMIZATION', 'MEMOIZATION'],
    tagColors: ['magenta', ''],
    timeAvg: 'O(n)', timeWorst: 'O(n)', timeBest: 'O(1)',
    space: 'O(n) / O(1)', stable: 'N/A',
    description: `Dynamic Programming (DP) is an algorithmic technique that solves complex problems by breaking them into simpler overlapping subproblems and storing the results (memoization/tabulation) to avoid redundant calculations. The Fibonacci sequence is the classic introduction to DP: the naive recursive solution has O(2ⁿ) complexity, but DP reduces it to O(n). DP is used in shortest path algorithms, sequence alignment, knapsack problems, and compiler optimization.`,
    steps: [
      'Identify the subproblems (e.g., fib(n) depends on fib(n-1) and fib(n-2)).',
      'Define the recurrence relation: fib(n) = fib(n-1) + fib(n-2).',
      'Choose an approach: top-down memoization or bottom-up tabulation.',
      'Memoization: store results in a cache; compute only once.',
      'Tabulation: fill a table iteratively from base cases upward.',
      'Space optimization: often only the last 2 values are needed → O(1) space.'
    ],
    animationType: 'dp',
    python: `<span class="cm"># Dynamic Programming — Fibonacci</span>

<span class="cm"># 1. Naive Recursive — O(2^n)</span>
<span class="kw">def</span> <span class="fn">fib_naive</span>(n: <span class="tp">int</span>) -> <span class="tp">int</span>:
    <span class="kw">if</span> n <= <span class="num">1</span>: <span class="kw">return</span> n
    <span class="kw">return</span> <span class="fn">fib_naive</span>(n-<span class="num">1</span>) + <span class="fn">fib_naive</span>(n-<span class="num">2</span>)

<span class="cm"># 2. Memoization — O(n) time, O(n) space</span>
<span class="kw">from</span> functools <span class="kw">import</span> lru_cache

<span class="kw">@lru_cache</span>(maxsize=<span class="kw">None</span>)
<span class="kw">def</span> <span class="fn">fib_memo</span>(n: <span class="tp">int</span>) -> <span class="tp">int</span>:
    <span class="kw">if</span> n <= <span class="num">1</span>: <span class="kw">return</span> n
    <span class="kw">return</span> <span class="fn">fib_memo</span>(n-<span class="num">1</span>) + <span class="fn">fib_memo</span>(n-<span class="num">2</span>)

<span class="cm"># 3. Tabulation — O(n) time, O(n) space</span>
<span class="kw">def</span> <span class="fn">fib_tab</span>(n: <span class="tp">int</span>) -> <span class="tp">int</span>:
    <span class="kw">if</span> n <= <span class="num">1</span>: <span class="kw">return</span> n
    dp = [<span class="num">0</span>] * (n + <span class="num">1</span>)
    dp[<span class="num">1</span>] = <span class="num">1</span>
    <span class="kw">for</span> i <span class="kw">in</span> <span class="fn">range</span>(<span class="num">2</span>, n + <span class="num">1</span>):
        dp[i] = dp[i-<span class="num">1</span>] + dp[i-<span class="num">2</span>]
    <span class="kw">return</span> dp[n]

<span class="cm"># 4. Space Optimized — O(n) time, O(1) space</span>
<span class="kw">def</span> <span class="fn">fib_opt</span>(n: <span class="tp">int</span>) -> <span class="tp">int</span>:
    a, b = <span class="num">0</span>, <span class="num">1</span>
    <span class="kw">for</span> _ <span class="kw">in</span> <span class="fn">range</span>(n):
        a, b = b, a + b
    <span class="kw">return</span> a`,

    csharp: `<span class="cm">// Dynamic Programming — Fibonacci in C#</span>

<span class="cm">// Memoization with Dictionary</span>
<span class="kw">private static</span> <span class="tp">Dictionary&lt;int, long&gt;</span> _memo = <span class="kw">new</span>();
<span class="kw">public static long</span> <span class="fn">FibMemo</span>(<span class="tp">int</span> n)
{
    <span class="kw">if</span> (n <= <span class="num">1</span>) <span class="kw">return</span> n;
    <span class="kw">if</span> (_memo.<span class="fn">TryGetValue</span>(n, <span class="kw">out long</span> cached)) <span class="kw">return</span> cached;
    <span class="kw">return</span> _memo[n] = <span class="fn">FibMemo</span>(n-<span class="num">1</span>) + <span class="fn">FibMemo</span>(n-<span class="num">2</span>);
}

<span class="cm">// Tabulation</span>
<span class="kw">public static long</span> <span class="fn">FibTab</span>(<span class="tp">int</span> n)
{
    <span class="kw">if</span> (n <= <span class="num">1</span>) <span class="kw">return</span> n;
    <span class="tp">long</span>[] dp = <span class="kw">new</span> <span class="tp">long</span>[n + <span class="num">1</span>];
    dp[<span class="num">1</span>] = <span class="num">1</span>;
    <span class="kw">for</span> (<span class="tp">int</span> i = <span class="num">2</span>; i <= n; i++)
        dp[i] = dp[i-<span class="num">1</span>] + dp[i-<span class="num">2</span>];
    <span class="kw">return</span> dp[n];
}

<span class="cm">// Space Optimized O(1)</span>
<span class="kw">public static long</span> <span class="fn">FibOpt</span>(<span class="tp">int</span> n)
{
    <span class="tp">long</span> a = <span class="num">0</span>, b = <span class="num">1</span>;
    <span class="kw">for</span> (<span class="tp">int</span> i = <span class="num">0</span>; i < n; i++)
        (a, b) = (b, a + b);
    <span class="kw">return</span> a;
}`
  },

  {
    id: 'selection-sort',
    num: '10',
    icon: '🎯',
    title: 'Selection Sort',
    shortDesc: 'Repeatedly selects the minimum element and places it in the correct position.',
    tags: ['SORTING', 'IN-PLACE'],
    tagColors: ['', 'yellow'],
    timeAvg: 'O(n²)', timeWorst: 'O(n²)', timeBest: 'O(n²)',
    space: 'O(1)', stable: 'No',
    description: `Selection Sort divides the array into a sorted and unsorted portion. In each pass, it finds the minimum element in the unsorted portion and swaps it with the first element of the unsorted portion, growing the sorted portion by one. Although it has the same O(n²) complexity as Bubble Sort, it makes at most O(n) swaps, making it efficient when write operations are costly. It's simple to implement and performs well on small datasets.`,
    steps: [
      'Start with the full array as the unsorted portion.',
      'Find the minimum element in the unsorted portion.',
      'Swap the minimum with the first element of the unsorted portion.',
      'The sorted portion grows by one (the minimum is now in place).',
      'Advance the boundary between sorted and unsorted portions.',
      'Repeat until the entire array is sorted.'
    ],
    animationType: 'sorting',
    python: `<span class="cm"># Selection Sort in Python</span>
<span class="kw">def</span> <span class="fn">selection_sort</span>(arr: <span class="tp">list</span>) -> <span class="tp">list</span>:
    n = <span class="fn">len</span>(arr)
    
    <span class="kw">for</span> i <span class="kw">in</span> <span class="fn">range</span>(n):
        <span class="cm"># Find minimum in unsorted portion</span>
        min_idx = i
        <span class="kw">for</span> j <span class="kw">in</span> <span class="fn">range</span>(i + <span class="num">1</span>, n):
            <span class="kw">if</span> arr[j] < arr[min_idx]:
                min_idx = j
        
        <span class="cm"># Swap minimum with first unsorted element</span>
        <span class="kw">if</span> min_idx != i:
            arr[i], arr[min_idx] = arr[min_idx], arr[i]
    
    <span class="kw">return</span> arr

<span class="cm"># Example</span>
data = [<span class="num">64</span>, <span class="num">25</span>, <span class="num">12</span>, <span class="num">22</span>, <span class="num">11</span>]
<span class="fn">print</span>(<span class="fn">selection_sort</span>(data))  <span class="cm"># [11, 12, 22, 25, 64]</span>`,

    csharp: `<span class="cm">// Selection Sort in C#</span>
<span class="kw">public static</span> <span class="tp">int</span>[] <span class="fn">SelectionSort</span>(<span class="tp">int</span>[] arr)
{
    <span class="tp">int</span> n = arr.Length;
    
    <span class="kw">for</span> (<span class="tp">int</span> i = <span class="num">0</span>; i < n - <span class="num">1</span>; i++)
    {
        <span class="tp">int</span> minIdx = i;
        
        <span class="cm">// Find minimum in unsorted portion</span>
        <span class="kw">for</span> (<span class="tp">int</span> j = i + <span class="num">1</span>; j < n; j++)
            <span class="kw">if</span> (arr[j] < arr[minIdx])
                minIdx = j;
        
        <span class="cm">// Swap if needed</span>
        <span class="kw">if</span> (minIdx != i)
            (arr[i], arr[minIdx]) = (arr[minIdx], arr[i]);
    }
    <span class="kw">return</span> arr;
}

<span class="cm">// Usage</span>
<span class="tp">int</span>[] data   = { <span class="num">64</span>, <span class="num">25</span>, <span class="num">12</span>, <span class="num">22</span>, <span class="num">11</span> };
<span class="tp">int</span>[] sorted = <span class="fn">SelectionSort</span>(data);
Console.<span class="fn">WriteLine</span>(string.<span class="fn">Join</span>(<span class="str">", "</span>, sorted));`
  }
];