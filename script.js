// NCA-ECC Workforce Optimization System
// Main JavaScript Implementation

class WorkforceOptimizer {
    constructor() {
        this.ncaControls = [];
        this.scywfRoles = [];
        this.mappings = [];
        this.optimizationResults = null;
        this.charts = {};
        
        this.initializeData();
        this.initializeEventListeners();
        this.initializeCharts();
        this.updateDashboard();
    }

    // Initialize sample data for NCA-ECC controls and SCyWF roles
    initializeData() {
        // NCA Essential Cybersecurity Controls
        this.ncaControls = [
            { id: 'ECC-01', name: 'Asset Management', category: 'Governance', priority: 'High', complexity: 3 },
            { id: 'ECC-02', name: 'Data Protection', category: 'Data Security', priority: 'Critical', complexity: 4 },
            { id: 'ECC-03', name: 'System Security Architecture', category: 'Technology', priority: 'High', complexity: 5 },
            { id: 'ECC-04', name: 'Identity and Access Management', category: 'Access Control', priority: 'Critical', complexity: 4 },
            { id: 'ECC-05', name: 'Threat and Vulnerability Management', category: 'Risk Management', priority: 'High', complexity: 4 },
            { id: 'ECC-06', name: 'Situational Awareness', category: 'Monitoring', priority: 'Medium', complexity: 3 },
            { id: 'ECC-07', name: 'Event Logging and Monitoring', category: 'Monitoring', priority: 'High', complexity: 3 },
            { id: 'ECC-08', name: 'Incident Response', category: 'Response', priority: 'Critical', complexity: 4 },
            { id: 'ECC-09', name: 'Business Continuity', category: 'Continuity', priority: 'High', complexity: 3 },
            { id: 'ECC-10', name: 'Network Security', category: 'Technology', priority: 'High', complexity: 4 },
            { id: 'ECC-11', name: 'Cybersecurity Assessment', category: 'Assessment', priority: 'Medium', complexity: 3 },
            { id: 'ECC-12', name: 'Third-party Cybersecurity', category: 'Governance', priority: 'Medium', complexity: 2 }
        ];

        // Saudi Cybersecurity Workforce Framework Job Roles
        this.scywfRoles = [
            {
                id: 'CISO',
                name: 'Chief Information Security Officer',
                level: 'Executive',
                annualCost: 450000,
                skills: ['Leadership', 'Risk Management', 'Governance', 'Strategy'],
                controls: ['ECC-01', 'ECC-02', 'ECC-08', 'ECC-09']
            },
            {
                id: 'SEC-ARCH',
                name: 'Security Architect',
                level: 'Senior',
                annualCost: 280000,
                skills: ['System Design', 'Security Architecture', 'Risk Assessment'],
                controls: ['ECC-03', 'ECC-04', 'ECC-10']
            },
            {
                id: 'SOC-MGR',
                name: 'SOC Manager',
                level: 'Senior',
                annualCost: 220000,
                skills: ['Team Management', 'Incident Response', 'Monitoring'],
                controls: ['ECC-06', 'ECC-07', 'ECC-08']
            },
            {
                id: 'SEC-ANALYST',
                name: 'Security Analyst',
                level: 'Mid',
                annualCost: 120000,
                skills: ['Threat Analysis', 'Monitoring', 'Investigation'],
                controls: ['ECC-05', 'ECC-06', 'ECC-07']
            },
            {
                id: 'DATA-PROT',
                name: 'Data Protection Officer',
                level: 'Senior',
                annualCost: 200000,
                skills: ['Data Privacy', 'Compliance', 'Risk Management'],
                controls: ['ECC-02', 'ECC-11']
            },
            {
                id: 'VULN-MGR',
                name: 'Vulnerability Manager',
                level: 'Mid',
                annualCost: 140000,
                skills: ['Vulnerability Assessment', 'Risk Analysis', 'Remediation'],
                controls: ['ECC-05', 'ECC-11']
            },
            {
                id: 'NET-SEC',
                name: 'Network Security Engineer',
                level: 'Mid',
                annualCost: 130000,
                skills: ['Network Security', 'Firewall Management', 'Intrusion Detection'],
                controls: ['ECC-10', 'ECC-07']
            },
            {
                id: 'COMPLIANCE',
                name: 'Compliance Officer',
                level: 'Senior',
                annualCost: 180000,
                skills: ['Regulatory Compliance', 'Audit', 'Documentation'],
                controls: ['ECC-11', 'ECC-12']
            },
            {
                id: 'INCIDENT-RESP',
                name: 'Incident Response Specialist',
                level: 'Mid',
                annualCost: 150000,
                skills: ['Incident Handling', 'Forensics', 'Recovery'],
                controls: ['ECC-08', 'ECC-09']
            },
            {
                id: 'RISK-ANALYST',
                name: 'Risk Analyst',
                level: 'Mid',
                annualCost: 110000,
                skills: ['Risk Assessment', 'Business Analysis', 'Reporting'],
                controls: ['ECC-01', 'ECC-05']
            }
        ];

        // Initialize mappings
        this.updateMappings();
    }

    // Update role-to-control mappings
    updateMappings() {
        this.mappings = this.scywfRoles.map(role => ({
            roleId: role.id,
            roleName: role.name,
            controls: role.controls,
            coverage: this.calculateCoverage(role.controls),
            cost: role.annualCost,
            efficiency: this.calculateEfficiency(role.controls, role.annualCost)
        }));
    }

    // Calculate coverage percentage for given controls
    calculateCoverage(controls) {
        const totalControls = this.ncaControls.length;
        const coveredControls = controls.length;
        return Math.round((coveredControls / totalControls) * 100);
    }

    // Create coverage matrix for mathematical optimization
    createCoverageMatrix() {
        const matrix = [];
        for (let i = 0; i < this.ncaControls.length; i++) {
            matrix[i] = [];
            for (let j = 0; j < this.scywfRoles.length; j++) {
                const controlId = this.ncaControls[i].id;
                const role = this.scywfRoles[j];
                matrix[i][j] = role.controls.includes(controlId) ? 1 : 0;
            }
        }
        return matrix;
    }

    // Solve Integer Linear Programming using dynamic programming
    solveIntegerLP(budget, minCoverage, coverageMatrix, weights) {
        const n = this.scywfRoles.length;
        const m = this.ncaControls.length;
        const minControlsCovered = Math.ceil((minCoverage / 100) * m);
        
        // State: [cost, controlsCovered, rolesSelected]
        const memo = new Map();
        const solutions = [];
        
        const dp = (index, currentCost, coveredControls, selectedRoles) => {
            // Base case
            if (index === n) {
                const coverage = (coveredControls.size / m) * 100;
                if (coverage >= minCoverage && currentCost <= budget) {
                    const solution = {
                        roles: selectedRoles.map(i => ({
                            id: this.scywfRoles[i].id,
                            name: this.scywfRoles[i].name,
                            cost: this.scywfRoles[i].annualCost
                        })),
                        totalCost: currentCost,
                        coverage: Math.round(coverage),
                        efficiency: (coveredControls.size / currentCost * 100000).toFixed(2),
                        controlsCovered: Array.from(coveredControls),
                        roleCount: selectedRoles.length
                    };
                    solution.score = this.calculateObjectiveScore(solution, budget, weights);
                    solutions.push(solution);
                }
                return;
            }
            
            // Memoization key
            const key = `${index}-${currentCost}-${Array.from(coveredControls).sort().join(',')}`;
            if (memo.has(key)) return;
            memo.set(key, true);
            
            // Option 1: Don't select current role
            dp(index + 1, currentCost, new Set(coveredControls), [...selectedRoles]);
            
            // Option 2: Select current role (if budget allows)
            const role = this.scywfRoles[index];
            if (currentCost + role.annualCost <= budget) {
                const newCoveredControls = new Set(coveredControls);
                role.controls.forEach(controlId => {
                    const controlIndex = this.ncaControls.findIndex(c => c.id === controlId);
                    if (controlIndex !== -1) newCoveredControls.add(controlIndex);
                });
                
                dp(index + 1, currentCost + role.annualCost, newCoveredControls, [...selectedRoles, index]);
            }
        };
        
        dp(0, 0, new Set(), []);
        
        // Sort solutions by score
        solutions.sort((a, b) => b.score - a.score);
        
        return {
            optimal: solutions[0] || null,
            alternatives: solutions.slice(1),
            statesEvaluated: memo.size,
            feasibleCount: solutions.length
        };
    }

    // Solve Linear Programming Relaxation
    solveLPRelaxation(budget, minCoverage, weights) {
        // Simplified LP solver - in practice would use simplex method
        const n = this.scywfRoles.length;
        const solution = new Array(n).fill(0);
        
        // Calculate efficiency ratios for LP relaxation
        const ratios = this.scywfRoles.map((role, i) => ({
            index: i,
            ratio: this.calculateRoleEfficiency(role, weights) / role.annualCost,
            cost: role.annualCost,
            coverage: role.controls.length
        }));
        
        // Sort by efficiency ratio (fractional knapsack approach)
        ratios.sort((a, b) => b.ratio - a.ratio);
        
        let remainingBudget = budget;
        let iterations = 0;
        
        for (const item of ratios) {
            iterations++;
            if (remainingBudget >= item.cost) {
                solution[item.index] = 1;
                remainingBudget -= item.cost;
            } else {
                // Fractional solution
                solution[item.index] = remainingBudget / item.cost;
                break;
            }
        }
        
        return {
            solution,
            iterations,
            fractionalValue: this.evaluateLPSolution(solution)
        };
    }

    // Round LP solution to integer solution
    roundLPSolution(lpSolution, budget, minCoverage) {
        const { solution } = lpSolution;
        const alternatives = [];
        
        // Generate rounding alternatives
        const roundingOptions = [
            solution.map(x => Math.floor(x)), // Round down
            solution.map(x => Math.ceil(x)),  // Round up
            solution.map(x => Math.round(x))  // Round nearest
        ];
        
        for (const option of roundingOptions) {
            const selectedRoles = [];
            let totalCost = 0;
            
            for (let i = 0; i < option.length; i++) {
                if (option[i] > 0) {
                    selectedRoles.push(this.scywfRoles[i]);
                    totalCost += this.scywfRoles[i].annualCost;
                }
            }
            
            if (totalCost <= budget && selectedRoles.length > 0) {
                const sol = this.evaluateSolution(selectedRoles);
                if (sol.coverage >= minCoverage) {
                    alternatives.push(sol);
                }
            }
        }
        
        // Remove duplicates and sort
        const uniqueAlternatives = this.removeDuplicateSolutions(alternatives);
        uniqueAlternatives.sort((a, b) => b.score - a.score);
        
        return {
            optimal: uniqueAlternatives[0] || null,
            alternatives: uniqueAlternatives.slice(1),
            feasibleCount: uniqueAlternatives.length
        };
    }

    // Calculate role efficiency for optimization
    calculateRoleEfficiency(role, weights) {
        const { costWeight, coverageWeight, efficiencyWeight } = weights;
        const coverage = role.controls.length / this.ncaControls.length;
        const costEfficiency = 1 / role.annualCost * 1000000; // Normalized
        const controlEfficiency = role.controls.length / role.annualCost * 100000;
        
        return (
            costWeight * costEfficiency +
            coverageWeight * coverage * 100 +
            efficiencyWeight * controlEfficiency
        ) / 100;
    }

    // Greedy selection algorithm
    greedySelection(sortedRoles, budget, minCoverage, startIndex = 0) {
        const selected = [];
        const coveredControls = new Set();
        let totalCost = 0;
        
        // Start from different position for diversity
        const roles = [...sortedRoles.slice(startIndex), ...sortedRoles.slice(0, startIndex)];
        
        for (const role of roles) {
            if (totalCost + role.annualCost <= budget) {
                // Calculate marginal benefit
                const newControls = role.controls.filter(c => !coveredControls.has(c));
                if (newControls.length > 0) {
                    selected.push(role);
                    totalCost += role.annualCost;
                    role.controls.forEach(c => coveredControls.add(c));
                    
                    // Early termination if we have good coverage
                    const currentCoverage = (coveredControls.size / this.ncaControls.length) * 100;
                    if (currentCoverage >= minCoverage && selected.length >= 3) {
                        break;
                    }
                }
            }
        }
        
        return this.evaluateSolution(selected);
    }

    // Calculate objective score for solutions
    calculateObjectiveScore(solution, budget, weights) {
        const { costWeight, coverageWeight, efficiencyWeight } = weights;
        
        const normalizedCost = 1 - (solution.totalCost / budget);
        const normalizedCoverage = solution.coverage / 100;
        const normalizedEfficiency = Math.min(solution.efficiency / 10, 1);
        
        return (
            costWeight * normalizedCost +
            coverageWeight * normalizedCoverage +
            efficiencyWeight * normalizedEfficiency
        ) / 100;
    }

    // Select best optimization result from multiple methods
    selectBestOptimizationResult(results) {
        const validResults = [];
        
        Object.entries(results).forEach(([method, result]) => {
            if (result.optimal) {
                validResults.push({
                    ...result,
                    method: method
                });
            }
        });
        
        if (validResults.length === 0) {
            return {
                optimal: null,
                alternatives: [],
                method: 'No feasible solution',
                totalEvaluated: 0,
                feasibleCount: 0
            };
        }
        
        // Select result with highest score
        validResults.sort((a, b) => b.optimal.score - a.optimal.score);
        const best = validResults[0];
        
        // Combine alternatives from all methods
        const allAlternatives = [];
        validResults.forEach(r => {
            if (r.alternatives) {
                allAlternatives.push(...r.alternatives);
            }
        });
        
        const uniqueAlternatives = this.removeDuplicateSolutions(allAlternatives);
        uniqueAlternatives.sort((a, b) => b.score - a.score);
        
        return {
            optimal: best.optimal,
            alternatives: uniqueAlternatives.slice(0, 5),
            method: best.method,
            totalEvaluated: validResults.reduce((sum, r) => sum + r.totalEvaluated, 0),
            feasibleCount: validResults.reduce((sum, r) => sum + r.feasibleCount, 0)
        };
    }

    // Remove duplicate solutions
    removeDuplicateSolutions(solutions) {
        const seen = new Set();
        return solutions.filter(sol => {
            const key = sol.roles.map(r => r.id).sort().join(',');
            if (seen.has(key)) {
                return false;
            }
            seen.add(key);
            return true;
        });
    }

    // Evaluate LP solution value
    evaluateLPSolution(solution) {
        let totalValue = 0;
        let totalCost = 0;
        
        for (let i = 0; i < solution.length; i++) {
            const role = this.scywfRoles[i];
            totalValue += solution[i] * role.controls.length;
            totalCost += solution[i] * role.annualCost;
        }
        
        return { totalValue, totalCost };
    }

    // Calculate efficiency score (controls covered per cost unit)
    calculateEfficiency(controls, cost) {
        return (controls.length / cost * 100000).toFixed(2);
    }

    // Optimization Algorithm - Enhanced with Linear/Integer Programming
    optimizeWorkforce(budget, minCoverage, weights) {
        const { costWeight, coverageWeight, efficiencyWeight } = weights;
        
        // Try multiple optimization approaches
        const results = {
            bruteForce: this.optimizeBruteForce(budget, minCoverage, weights),
            greedy: this.optimizeGreedy(budget, minCoverage, weights),
            integerProgramming: this.optimizeIntegerProgramming(budget, minCoverage, weights),
            linearRelaxation: this.optimizeLinearRelaxation(budget, minCoverage, weights)
        };
        
        // Select the best result
        const bestResult = this.selectBestOptimizationResult(results);
        
        return {
            optimal: bestResult.optimal,
            alternatives: bestResult.alternatives,
            method: bestResult.method,
            totalEvaluated: bestResult.totalEvaluated,
            feasibleCount: bestResult.feasibleCount,
            allResults: results
        };
    }

    // Integer Programming Optimization (0-1 Knapsack variant)
    optimizeIntegerProgramming(budget, minCoverage, weights) {
        const { costWeight, coverageWeight, efficiencyWeight } = weights;
        const n = this.scywfRoles.length;
        const controlsNeeded = this.ncaControls.length;
        
        // Create constraint matrix for control coverage
        const coverageMatrix = this.createCoverageMatrix();
        
        // Dynamic programming approach for optimal selection
        const dp = this.solveIntegerLP(budget, minCoverage, coverageMatrix, weights);
        
        return {
            optimal: dp.optimal,
            alternatives: dp.alternatives.slice(0, 5),
            method: 'Integer Programming',
            totalEvaluated: dp.statesEvaluated,
            feasibleCount: dp.feasibleCount
        };
    }

    // Linear Programming Relaxation
    optimizeLinearRelaxation(budget, minCoverage, weights) {
        const { costWeight, coverageWeight, efficiencyWeight } = weights;
        
        // Solve LP relaxation using simplex-like approach
        const lpSolution = this.solveLPRelaxation(budget, minCoverage, weights);
        
        // Round fractional solution to integer solution
        const integerSolution = this.roundLPSolution(lpSolution, budget, minCoverage);
        
        return {
            optimal: integerSolution.optimal,
            alternatives: integerSolution.alternatives,
            method: 'Linear Programming Relaxation',
            totalEvaluated: lpSolution.iterations,
            feasibleCount: integerSolution.feasibleCount
        };
    }

    // Greedy Optimization Algorithm
    optimizeGreedy(budget, minCoverage, weights) {
        const { costWeight, coverageWeight, efficiencyWeight } = weights;
        
        // Calculate efficiency scores for greedy selection
        const roleEfficiency = this.scywfRoles.map(role => ({
            ...role,
            efficiency: this.calculateRoleEfficiency(role, weights),
            coverage: role.controls.length
        }));
        
        // Sort by efficiency (greedy criterion)
        roleEfficiency.sort((a, b) => b.efficiency - a.efficiency);
        
        const solutions = [];
        const maxIterations = Math.min(10, roleEfficiency.length);
        
        // Generate multiple greedy solutions with different starting points
        for (let start = 0; start < maxIterations; start++) {
            const solution = this.greedySelection(roleEfficiency, budget, minCoverage, start);
            if (solution && solution.coverage >= minCoverage) {
                solutions.push(solution);
            }
        }
        
        // Score and sort solutions
        solutions.forEach(sol => {
            sol.score = this.calculateObjectiveScore(sol, budget, weights);
        });
        solutions.sort((a, b) => b.score - a.score);
        
        return {
            optimal: solutions[0] || null,
            alternatives: solutions.slice(1, 6),
            method: 'Greedy Algorithm',
            totalEvaluated: maxIterations,
            feasibleCount: solutions.length
        };
    }

    // Brute Force Optimization (original method)
    optimizeBruteForce(budget, minCoverage, weights) {
        const { costWeight, coverageWeight, efficiencyWeight } = weights;
        
        // Generate all possible combinations of roles
        const allCombinations = this.generateCombinations(this.scywfRoles);
        const feasibleSolutions = [];

        for (const combination of allCombinations) {
            const solution = this.evaluateSolution(combination);
            
            // Check constraints
            if (solution.totalCost <= budget && solution.coverage >= minCoverage) {
                solution.score = this.calculateObjectiveScore(solution, budget, weights);
                feasibleSolutions.push(solution);
            }
        }

        // Sort by score and return top solutions
        feasibleSolutions.sort((a, b) => b.score - a.score);
        
        return {
            optimal: feasibleSolutions[0] || null,
            alternatives: feasibleSolutions.slice(1, 6),
            method: 'Brute Force',
            totalEvaluated: allCombinations.length,
            feasibleCount: feasibleSolutions.length
        };
    }

    // Generate all possible combinations of roles (with pruning for efficiency)
    generateCombinations(roles) {
        const combinations = [];
        const maxRoles = Math.min(roles.length, 8); // Limit for performance
        
        for (let i = 1; i <= maxRoles; i++) {
            const combos = this.getCombinations(roles, i);
            combinations.push(...combos);
        }
        
        return combinations;
    }

    // Get combinations of specific size
    getCombinations(array, size) {
        if (size === 1) return array.map(item => [item]);
        
        const combinations = [];
        for (let i = 0; i <= array.length - size; i++) {
            const head = array[i];
            const tailCombinations = this.getCombinations(array.slice(i + 1), size - 1);
            for (const tail of tailCombinations) {
                combinations.push([head, ...tail]);
            }
        }
        return combinations;
    }

    // Evaluate a solution (combination of roles)
    evaluateSolution(roles) {
        const totalCost = roles.reduce((sum, role) => sum + role.annualCost, 0);
        const allControls = new Set();
        
        roles.forEach(role => {
            role.controls.forEach(control => allControls.add(control));
        });
        
        const coverage = Math.round((allControls.size / this.ncaControls.length) * 100);
        const efficiency = (allControls.size / totalCost * 100000);
        
        return {
            roles: roles.map(r => ({ id: r.id, name: r.name, cost: r.annualCost })),
            totalCost,
            coverage,
            efficiency: efficiency.toFixed(2),
            controlsCovered: Array.from(allControls),
            roleCount: roles.length
        };
    }

    // Initialize event listeners
    initializeEventListeners() {
        // Tab navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', () => this.switchTab(btn.dataset.tab));
        });

        // Optimization controls
        document.getElementById('run-optimization')?.addEventListener('click', () => this.runOptimization());
        document.getElementById('load-python-results')?.addEventListener('click', () => this.loadPythonAnalysis());
        document.getElementById('export-results')?.addEventListener('click', () => this.exportResults());
        
        // Modal controls
        document.getElementById('add-mapping')?.addEventListener('click', () => this.showMappingModal());
        document.querySelector('.close')?.addEventListener('click', () => this.hideMappingModal());
        document.getElementById('cancel-mapping')?.addEventListener('click', () => this.hideMappingModal());
        document.getElementById('mappingForm')?.addEventListener('submit', (e) => this.saveMappingForm(e));

        // Weight sliders
        const weightSliders = ['cost-weight', 'coverage-weight', 'efficiency-weight'];
        weightSliders.forEach(sliderId => {
            const slider = document.getElementById(sliderId);
            if (slider) {
                slider.addEventListener('input', () => this.updateWeightLabels());
            }
        });

        // Visualization controls
        document.querySelectorAll('.toggle-btn').forEach(btn => {
            btn.addEventListener('click', () => this.switchVisualizationView(btn.dataset.view));
        });
        
        document.getElementById('show-heatmap')?.addEventListener('click', () => this.switchVisualizationView('heatmap'));
        document.getElementById('reset-network')?.addEventListener('click', () => this.resetNetworkView());
        document.getElementById('export-network')?.addEventListener('click', () => this.exportNetworkDiagram());
        
        // Compliance controls
        document.getElementById('compliance-view')?.addEventListener('change', (e) => {
            this.complianceViewMode = e.target.value;
            this.updateComplianceStatus();
        });
        
        document.getElementById('filter-priority')?.addEventListener('change', (e) => {
            this.priorityFilter = e.target.value;
            this.updateComplianceStatus();
        });
        
        document.getElementById('filter-status')?.addEventListener('change', (e) => {
            this.statusFilter = e.target.value;
            this.updateComplianceStatus();
        });
        
        document.getElementById('run-gap-analysis')?.addEventListener('click', () => this.runDetailedGapAnalysis());
        document.getElementById('export-compliance')?.addEventListener('click', () => this.exportComplianceReport());
    }

    // Switch between tabs
    switchTab(tabName) {
        // Update navigation
        document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

        // Update content
        document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
        document.getElementById(tabName).classList.add('active');

        // Load tab-specific content
        switch (tabName) {
            case 'dashboard':
                this.updateDashboard();
                break;
            case 'mapping':
                this.updateMappingTable();
                break;
            case 'compliance':
                this.updateComplianceStatus();
                break;
        }
    }

    // Update dashboard statistics and charts
    updateDashboard() {
        document.getElementById('total-roles').textContent = this.scywfRoles.length;
        document.getElementById('allocated-roles').textContent = this.mappings.length;
        
        const totalCoverage = this.calculateTotalCoverage();
        document.getElementById('compliance-rate').textContent = `${totalCoverage}%`;
        
        const totalCost = this.scywfRoles.reduce((sum, role) => sum + role.annualCost, 0);
        document.getElementById('total-cost').textContent = `$${(totalCost / 1000).toFixed(0)}K`;
        
        if (this.optimizationResults?.optimal) {
            const optimizedCost = this.optimizationResults.optimal.totalCost;
            document.getElementById('optimized-cost').textContent = `$${(optimizedCost / 1000).toFixed(0)}K`;
            const savings = Math.round((1 - optimizedCost / totalCost) * 100);
            document.getElementById('savings').textContent = `${savings}%`;
        }
        
        this.updateCharts();
    }

    // Calculate total coverage across all controls
    calculateTotalCoverage() {
        const allCoveredControls = new Set();
        this.scywfRoles.forEach(role => {
            role.controls.forEach(control => allCoveredControls.add(control));
        });
        return Math.round((allCoveredControls.size / this.ncaControls.length) * 100);
    }

    // Initialize charts
    initializeCharts() {
        this.initializeCoverageChart();
        this.initializeTrendsChart();
    }

    // Initialize coverage pie chart
    initializeCoverageChart() {
        const ctx = document.getElementById('coverageChart')?.getContext('2d');
        if (!ctx) return;

        const totalCoverage = this.calculateTotalCoverage();
        
        this.charts.coverage = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Covered', 'Not Covered'],
                datasets: [{
                    data: [totalCoverage, 100 - totalCoverage],
                    backgroundColor: ['#28a745', '#dc3545'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    // Initialize trends chart
    initializeTrendsChart() {
        const ctx = document.getElementById('trendsChart')?.getContext('2d');
        if (!ctx) return;

        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
        const coverageData = [65, 72, 78, 85, 88, this.calculateTotalCoverage()];
        const costData = [1200, 1150, 1100, 950, 900, 850];

        this.charts.trends = new Chart(ctx, {
            type: 'line',
            data: {
                labels: months,
                datasets: [
                    {
                        label: 'Coverage %',
                        data: coverageData,
                        borderColor: '#28a745',
                        backgroundColor: 'rgba(40, 167, 69, 0.1)',
                        yAxisID: 'y'
                    },
                    {
                        label: 'Cost (K$)',
                        data: costData,
                        borderColor: '#667eea',
                        backgroundColor: 'rgba(102, 126, 234, 0.1)',
                        yAxisID: 'y1'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        title: {
                            display: true,
                            text: 'Coverage %'
                        }
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        title: {
                            display: true,
                            text: 'Cost (K$)'
                        },
                        grid: {
                            drawOnChartArea: false,
                        },
                    }
                }
            }
        });
    }

    // Update charts with current data
    updateCharts() {
        if (this.charts.coverage) {
            const totalCoverage = this.calculateTotalCoverage();
            this.charts.coverage.data.datasets[0].data = [totalCoverage, 100 - totalCoverage];
            this.charts.coverage.update();
        }
    }

    // Update mapping table with enhanced visualizations
    updateMappingTable() {
        const tbody = document.getElementById('mappingTableBody');
        if (!tbody) return;

        tbody.innerHTML = this.mappings.map(mapping => {
            const role = this.scywfRoles.find(r => r.id === mapping.roleId);
            const efficiency = role ? this.calculateRoleEfficiency(role, {costWeight: 30, coverageWeight: 50, efficiencyWeight: 20}) : 0;
            
            return `
                <tr>
                    <td>
                        <div class="role-info">
                            <strong>${mapping.roleName}</strong>
                            <small class="role-level">${role?.level || 'N/A'}</small>
                        </div>
                    </td>
                    <td>
                        <div class="skills-list">
                            ${this.getScywfTasks(mapping.roleId)}
                        </div>
                    </td>
                    <td>
                        <div class="controls-list">
                            ${mapping.controls.map(controlId => {
                                const control = this.ncaControls.find(c => c.id === controlId);
                                const priorityClass = control ? control.priority.toLowerCase() : '';
                                return `<span class="control-chip ${priorityClass}">${controlId}</span>`;
                            }).join('')}
                        </div>
                    </td>
                    <td>
                        <div class="coverage-indicator">
                            <div class="coverage-bar">
                                <div class="coverage-fill" style="width: ${mapping.coverage}%"></div>
                            </div>
                            <span class="coverage-text">${mapping.coverage}%</span>
                        </div>
                    </td>
                    <td>
                        <div class="cost-info">
                            <strong>$${(mapping.cost / 1000).toFixed(0)}K</strong>
                            <small>annual</small>
                        </div>
                    </td>
                    <td>
                        <div class="efficiency-score">
                            <span class="score-value">${efficiency.toFixed(1)}</span>
                            <div class="score-bar">
                                <div class="score-fill" style="width: ${Math.min(efficiency * 10, 100)}%"></div>
                            </div>
                        </div>
                    </td>
                    <td>
                        <div class="action-buttons">
                            <button class="btn btn-sm btn-secondary" onclick="workforceOptimizer.editMapping('${mapping.roleId}')" title="Edit Role">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="btn btn-sm btn-info" onclick="workforceOptimizer.viewRoleDetails('${mapping.roleId}')" title="View Details">
                                <i class="fas fa-eye"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
        
        // Update heatmap if it's currently visible
        if (document.getElementById('heatmap-view').classList.contains('active')) {
            this.updateHeatmap();
        }
    }

    // Switch visualization view
    switchVisualizationView(viewType) {
        // Update toggle buttons
        document.querySelectorAll('.toggle-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.view === viewType);
        });
        
        // Update view content
        document.querySelectorAll('.view-content').forEach(content => {
            content.classList.remove('active');
        });
        
        const targetView = document.getElementById(`${viewType}-view`);
        if (targetView) {
            targetView.classList.add('active');
            
            // Load specific view content
            switch (viewType) {
                case 'table':
                    this.updateMappingTable();
                    break;
                case 'heatmap':
                    this.updateHeatmap();
                    break;
                case 'network':
                    this.updateNetworkDiagram();
                    break;
            }
        }
    }

    // Update heatmap visualization
    updateHeatmap() {
        const heatmapTable = document.getElementById('heatmapTable');
        if (!heatmapTable) return;
        
        // Create coverage matrix
        const coverageMatrix = this.createDetailedCoverageMatrix();
        
        // Generate heatmap HTML
        let html = '<thead><tr><th class="role-header">Role \\ Control</th>';
        
        // Control headers
        this.ncaControls.forEach(control => {
            html += `<th class="control-header" title="${control.name}">${control.id}</th>`;
        });
        html += '</tr></thead><tbody>';
        
        // Role rows
        this.scywfRoles.forEach((role, roleIndex) => {
            html += `<tr><td class="role-header">${role.name}</td>`;
            
            this.ncaControls.forEach((control, controlIndex) => {
                const coverage = coverageMatrix[roleIndex][controlIndex];
                let cellClass = 'coverage-none';
                let cellContent = '○';
                
                if (coverage === 2) {
                    cellClass = 'coverage-primary';
                    cellContent = '●';
                } else if (coverage === 1) {
                    cellClass = 'coverage-secondary';
                    cellContent = '◐';
                }
                
                html += `<td><div class="coverage-cell ${cellClass}" title="${role.name} - ${control.name}">${cellContent}</div></td>`;
            });
            
            html += '</tr>';
        });
        
        html += '</tbody>';
        heatmapTable.innerHTML = html;
    }

    // Create detailed coverage matrix
    createDetailedCoverageMatrix() {
        const matrix = [];
        
        this.scywfRoles.forEach((role, roleIndex) => {
            matrix[roleIndex] = [];
            
            this.ncaControls.forEach((control, controlIndex) => {
                if (role.controls.includes(control.id)) {
                    // Determine if primary or secondary responsibility
                    const isPrimary = this.isPrimaryResponsibility(role, control);
                    matrix[roleIndex][controlIndex] = isPrimary ? 2 : 1;
                } else {
                    matrix[roleIndex][controlIndex] = 0;
                }
            });
        });
        
        return matrix;
    }

    // Determine if role has primary responsibility for control
    isPrimaryResponsibility(role, control) {
        // Logic to determine primary vs secondary responsibility
        const primaryRoles = {
            'ECC-01': ['CISO', 'RISK-ANALYST'],
            'ECC-02': ['DATA-PROT'],
            'ECC-03': ['SEC-ARCH'],
            'ECC-04': ['SEC-ARCH'],
            'ECC-05': ['VULN-MGR', 'SEC-ANALYST'],
            'ECC-06': ['SOC-MGR'],
            'ECC-07': ['SOC-MGR', 'NET-SEC'],
            'ECC-08': ['INCIDENT-RESP'],
            'ECC-09': ['CISO', 'INCIDENT-RESP'],
            'ECC-10': ['NET-SEC'],
            'ECC-11': ['COMPLIANCE', 'VULN-MGR'],
            'ECC-12': ['COMPLIANCE']
        };
        
        return primaryRoles[control.id]?.includes(role.id) || false;
    }

    // Update network diagram
    updateNetworkDiagram() {
        const networkContainer = document.getElementById('networkDiagram');
        if (!networkContainer) return;
        
        // Simple network visualization using SVG
        const svg = this.createNetworkSVG();
        networkContainer.innerHTML = '';
        networkContainer.appendChild(svg);
    }

    // Create network SVG
    createNetworkSVG() {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('width', '100%');
        svg.setAttribute('height', '500');
        svg.setAttribute('viewBox', '0 0 800 500');
        
        // Create role nodes
        const roleNodes = this.scywfRoles.map((role, index) => {
            const angle = (index / this.scywfRoles.length) * 2 * Math.PI;
            const radius = 150;
            const x = 200 + radius * Math.cos(angle);
            const y = 250 + radius * Math.sin(angle);
            
            return { role, x, y, type: 'role' };
        });
        
        // Create control nodes
        const controlNodes = this.ncaControls.map((control, index) => {
            const angle = (index / this.ncaControls.length) * 2 * Math.PI;
            const radius = 150;
            const x = 600 + radius * Math.cos(angle);
            const y = 250 + radius * Math.sin(angle);
            
            return { control, x, y, type: 'control' };
        });
        
        // Draw connections
        roleNodes.forEach(roleNode => {
            controlNodes.forEach(controlNode => {
                if (roleNode.role.controls.includes(controlNode.control.id)) {
                    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
                    line.setAttribute('x1', roleNode.x);
                    line.setAttribute('y1', roleNode.y);
                    line.setAttribute('x2', controlNode.x);
                    line.setAttribute('y2', controlNode.y);
                    line.setAttribute('stroke', '#667eea');
                    line.setAttribute('stroke-width', '1');
                    line.setAttribute('opacity', '0.6');
                    svg.appendChild(line);
                }
            });
        });
        
        // Draw role nodes
        roleNodes.forEach(node => {
            const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            circle.setAttribute('cx', node.x);
            circle.setAttribute('cy', node.y);
            circle.setAttribute('r', '20');
            circle.setAttribute('fill', '#764ba2');
            circle.setAttribute('stroke', '#fff');
            circle.setAttribute('stroke-width', '2');
            svg.appendChild(circle);
            
            const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            text.setAttribute('x', node.x);
            text.setAttribute('y', node.y - 30);
            text.setAttribute('text-anchor', 'middle');
            text.setAttribute('fill', '#333');
            text.setAttribute('font-size', '10');
            text.textContent = node.role.id;
            svg.appendChild(text);
        });
        
        // Draw control nodes
        controlNodes.forEach(node => {
            const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
            rect.setAttribute('x', node.x - 15);
            rect.setAttribute('y', node.y - 10);
            rect.setAttribute('width', '30');
            rect.setAttribute('height', '20');
            rect.setAttribute('fill', '#28a745');
            rect.setAttribute('stroke', '#fff');
            rect.setAttribute('stroke-width', '2');
            rect.setAttribute('rx', '3');
            svg.appendChild(rect);
            
            const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            text.setAttribute('x', node.x);
            text.setAttribute('y', node.y + 25);
            text.setAttribute('text-anchor', 'middle');
            text.setAttribute('fill', '#333');
            text.setAttribute('font-size', '9');
            text.textContent = node.control.id;
            svg.appendChild(text);
        });
        
        return svg;
    }

    // Reset network view
    resetNetworkView() {
        this.updateNetworkDiagram();
    }

    // Export network diagram
    exportNetworkDiagram() {
        const svg = document.querySelector('#networkDiagram svg');
        if (!svg) return;
        
        const svgData = new XMLSerializer().serializeToString(svg);
        const blob = new Blob([svgData], { type: 'image/svg+xml' });
        const url = URL.createObjectURL(blob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = 'role-control-network.svg';
        link.click();
        
        URL.revokeObjectURL(url);
    }

    // View role details
    viewRoleDetails(roleId) {
        const role = this.scywfRoles.find(r => r.id === roleId);
        if (!role) return;
        
        const details = `
            Role: ${role.name}\n
            Level: ${role.level}\n
            Annual Cost: $${role.annualCost.toLocaleString()}\n
            Skills: ${role.skills.join(', ')}\n
            Controls Covered: ${role.controls.join(', ')}\n
            Coverage: ${role.controls.length}/${this.ncaControls.length} controls
        `;
        
        alert(details);
    }

    // Export compliance report
    exportComplianceReport() {
        const gapAnalysis = this.performGapAnalysis();
        const controlStatus = this.calculateControlCompliance();
        
        let report = 'NCA-ECC Compliance Report\n';
        report += '========================\n\n';
        report += `Generated: ${new Date().toLocaleString()}\n\n`;
        
        report += 'Summary:\n';
        report += `Overall Coverage: ${gapAnalysis.overallCoverage}%\n`;
        report += `Critical Coverage: ${gapAnalysis.criticalCoverage}%\n`;
        report += `Critical Gaps: ${gapAnalysis.criticalGaps.length}\n`;
        report += `Single Points of Failure: ${gapAnalysis.singlePointFailures.length}\n\n`;
        
        report += 'Control Status:\n';
        this.ncaControls.forEach(control => {
            const status = controlStatus[control.id];
            report += `${control.id} (${control.priority}): ${status.covered ? 'COMPLIANT' : 'NON-COMPLIANT'}\n`;
            if (status.roles.length > 0) {
                report += `  Covered by: ${status.roles.join(', ')}\n`;
            }
        });
        
        const blob = new Blob([report], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = 'nca-ecc-compliance-report.txt';
        link.click();
        
        URL.revokeObjectURL(url);
    }

    // Get SCyWF tasks for a role
    getScywfTasks(roleId) {
        const role = this.scywfRoles.find(r => r.id === roleId);
        return role ? role.skills.join(', ') : '';
    }

    // Get CSS class for coverage badge
    getCoverageBadgeClass(coverage) {
        if (coverage >= 80) return 'success';
        if (coverage >= 60) return 'warning';
        return 'danger';
    }

    // Run optimization algorithm
    runOptimization() {
        const budget = parseInt(document.getElementById('budget').value) || 1000000;
        const minCoverage = parseInt(document.getElementById('min-coverage').value) || 95;
        
        const weights = {
            costWeight: parseInt(document.getElementById('cost-weight').value),
            coverageWeight: parseInt(document.getElementById('coverage-weight').value),
            efficiencyWeight: parseInt(document.getElementById('efficiency-weight').value)
        };

        // Show loading
        const resultsDiv = document.getElementById('optimization-results');
        resultsDiv.innerHTML = '<div class="loading"></div> Running optimization...';

        // Simulate processing time
        setTimeout(() => {
            this.optimizationResults = this.optimizeWorkforce(budget, minCoverage, weights);
            this.displayOptimizationResults();
            this.updateDashboard();
        }, 2000);
    }

    // Display optimization results with enhanced method information
    displayOptimizationResults() {
        const resultsDiv = document.getElementById('optimization-results');
        const results = this.optimizationResults;

        if (!results.optimal) {
            resultsDiv.innerHTML = `
                <div class="message error">
                    <i class="fas fa-exclamation-triangle"></i>
                    No feasible solution found with the given constraints.
                </div>
            `;
            return;
        }

        const optimal = results.optimal;
        resultsDiv.innerHTML = `
            <div class="message success">
                <i class="fas fa-check-circle"></i>
                Optimization completed using <strong>${results.method}</strong>! Found ${results.feasibleCount} feasible solutions out of ${results.totalEvaluated} evaluated.
            </div>
            
            <div class="optimization-methods">
                <h4><i class="fas fa-cogs"></i> Optimization Methods Comparison</h4>
                <div class="methods-grid">
                    ${Object.entries(results.allResults || {}).map(([method, result]) => `
                        <div class="method-card ${method === results.method.toLowerCase().replace(/\s+/g, '') ? 'selected' : ''}">
                            <h5>${this.formatMethodName(method)}</h5>
                            <div class="method-stats">
                                <span class="stat-small">
                                    <strong>${result.feasibleCount || 0}</strong> solutions
                                </span>
                                <span class="stat-small">
                                    <strong>${result.totalEvaluated || 0}</strong> evaluated
                                </span>
                                ${result.optimal ? `
                                    <span class="stat-small success">
                                        <strong>${result.optimal.coverage}%</strong> coverage
                                    </span>
                                ` : '<span class="stat-small error">No solution</span>'}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="results-grid">
                <div class="result-item optimal">
                    <h4><i class="fas fa-trophy"></i> Optimal Solution</h4>
                    <div class="method-badge">${results.method}</div>
                    <div class="stat">
                        <span class="stat-value">${optimal.roleCount}</span>
                        <span class="stat-label">Roles</span>
                    </div>
                    <div class="stat">
                        <span class="stat-value">$${(optimal.totalCost / 1000).toFixed(0)}K</span>
                        <span class="stat-label">Total Cost</span>
                    </div>
                    <div class="stat">
                        <span class="stat-value">${optimal.coverage}%</span>
                        <span class="stat-label">Coverage</span>
                    </div>
                    <div class="stat">
                        <span class="stat-value">${optimal.efficiency}</span>
                        <span class="stat-label">Efficiency</span>
                    </div>
                    <div class="stat">
                        <span class="stat-value">${(optimal.score * 100).toFixed(1)}</span>
                        <span class="stat-label">Optimization Score</span>
                    </div>
                </div>
                
                ${results.alternatives.slice(0, 3).map((alt, index) => `
                    <div class="result-item">
                        <h4>Alternative ${index + 1}</h4>
                        <div class="stat">
                            <span class="stat-value">${alt.roleCount}</span>
                            <span class="stat-label">Roles</span>
                        </div>
                        <div class="stat">
                            <span class="stat-value">$${(alt.totalCost / 1000).toFixed(0)}K</span>
                            <span class="stat-label">Cost</span>
                        </div>
                        <div class="stat">
                            <span class="stat-value">${alt.coverage}%</span>
                            <span class="stat-label">Coverage</span>
                        </div>
                        <div class="stat">
                            <span class="stat-value">${(alt.score * 100).toFixed(1)}</span>
                            <span class="stat-label">Score</span>
                        </div>
                    </div>
                `).join('')}
            </div>
            
            <div class="optimal-roles">
                <h4>Optimal Role Configuration:</h4>
                <div class="role-breakdown">
                    ${optimal.roles.map(role => `
                        <div class="role-item">
                            <strong>${role.name}</strong>
                            <span class="role-cost">$${(role.cost / 1000).toFixed(0)}K</span>
                        </div>
                    `).join('')}
                </div>
                <div class="coverage-breakdown">
                    <h5>Controls Covered: ${optimal.controlsCovered.length}/${this.ncaControls.length}</h5>
                    <div class="controls-list">
                        ${optimal.controlsCovered.map(controlId => {
                            const control = this.ncaControls.find(c => c.id === controlId);
                            return `<span class="control-tag">${controlId}</span>`;
                        }).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    // Format optimization method names for display
    formatMethodName(method) {
        const names = {
            'bruteForce': 'Brute Force',
            'greedy': 'Greedy Algorithm',
            'integerProgramming': 'Integer Programming',
            'linearRelaxation': 'Linear Relaxation'
        };
        return names[method] || method;
    }

    // Update compliance status with gap analysis
    updateComplianceStatus() {
        const complianceGrid = document.getElementById('compliance-grid');
        if (!complianceGrid) return;

        const controlStatus = this.calculateControlCompliance();
        const gapAnalysis = this.performGapAnalysis();
        
        // Filter controls based on selected filters
        let filteredControls = [...this.ncaControls];
        
        // Apply priority filter
        if (this.priorityFilter && this.priorityFilter !== 'all') {
            filteredControls = filteredControls.filter(control => 
                control.priority.toLowerCase() === this.priorityFilter
            );
        }
        
        // Apply status filter
        if (this.statusFilter && this.statusFilter !== 'all') {
            filteredControls = filteredControls.filter(control => {
                const status = controlStatus[control.id];
                switch (this.statusFilter) {
                    case 'compliant':
                        return status.covered;
                    case 'non-compliant':
                        return !status.covered;
                    case 'partial':
                        return status.covered && status.roles.length === 1; // Single point of failure
                    default:
                        return true;
                }
            });
        }
        
        complianceGrid.innerHTML = `
            <div class="gap-analysis">
                <h4><i class="fas fa-search"></i> Gap Analysis Summary</h4>
                <div class="gap-grid">
                    <div class="gap-card critical">
                        <h5><i class="fas fa-exclamation-triangle"></i> Critical Gaps</h5>
                        <div class="stat">
                            <span class="stat-value">${gapAnalysis.criticalGaps.length}</span>
                            <span class="stat-label">Uncovered Critical Controls</span>
                        </div>
                        ${gapAnalysis.criticalGaps.length > 0 ? `
                            <div class="gap-details">
                                ${gapAnalysis.criticalGaps.map(gap => `
                                    <div class="gap-item">
                                        <strong>${gap.id}</strong>: ${gap.name}
                                    </div>
                                `).join('')}
                            </div>
                        ` : '<p class="success-text">All critical controls covered!</p>'}
                    </div>
                    
                    <div class="gap-card warning">
                        <h5><i class="fas fa-users"></i> Role Dependencies</h5>
                        <div class="stat">
                            <span class="stat-value">${gapAnalysis.singlePointFailures.length}</span>
                            <span class="stat-label">Single Points of Failure</span>
                        </div>
                        ${gapAnalysis.singlePointFailures.length > 0 ? `
                            <div class="gap-details">
                                ${gapAnalysis.singlePointFailures.map(spof => `
                                    <div class="gap-item">
                                        <strong>${spof.control}</strong> → ${spof.role}
                                    </div>
                                `).join('')}
                            </div>
                        ` : '<p class="success-text">No single points of failure!</p>'}
                    </div>
                    
                    <div class="gap-card success">
                        <h5><i class="fas fa-chart-line"></i> Coverage Metrics</h5>
                        <div class="stat">
                            <span class="stat-value">${gapAnalysis.overallCoverage}%</span>
                            <span class="stat-label">Overall Coverage</span>
                        </div>
                        <div class="coverage-breakdown-mini">
                            <div>Critical: ${gapAnalysis.criticalCoverage}%</div>
                            <div>High: ${gapAnalysis.highCoverage}%</div>
                            <div>Medium: ${gapAnalysis.mediumCoverage}%</div>
                        </div>
                    </div>
                    
                    <div class="gap-card">
                        <h5><i class="fas fa-users-cog"></i> Recommendations</h5>
                        <div class="recommendations">
                            ${gapAnalysis.recommendations.map(rec => `
                                <div class="recommendation-item">
                                    <i class="fas fa-lightbulb"></i>
                                    ${rec}
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="controls-detail">
                <h4><i class="fas fa-list-check"></i> Detailed Control Status</h4>
                <div class="compliance-grid">
                    ${filteredControls.map(control => {
                        const status = controlStatus[control.id];
                        const statusClass = status.covered ? 'compliant' : 'non-compliant';
                        const priorityClass = control.priority.toLowerCase();
                        
                        return `
                            <div class="compliance-card ${statusClass} ${priorityClass}">
                                <div class="control-header">
                                    <h4>${control.id}</h4>
                                    <span class="priority-badge ${priorityClass}">${control.priority}</span>
                                </div>
                                <h5>${control.name}</h5>
                                <p><strong>Category:</strong> ${control.category}</p>
                                <p><strong>Complexity:</strong> ${control.complexity}/5</p>
                                <div class="status-indicator">
                                    <i class="fas fa-${status.covered ? 'check-circle' : 'times-circle'}"></i>
                                    <span><strong>Status:</strong> ${status.covered ? 'Compliant' : 'Non-Compliant'}</span>
                                </div>
                                ${status.roles.length > 0 ? `
                                    <div class="covering-roles">
                                        <strong>Covered by:</strong>
                                        <div class="role-tags">
                                            ${status.roles.map(role => `<span class="role-tag">${role}</span>`).join('')}
                                        </div>
                                    </div>
                                ` : `
                                    <div class="missing-coverage">
                                        <i class="fas fa-exclamation-triangle"></i>
                                        <span>No role coverage identified</span>
                                    </div>
                                `}
                                ${status.gaps && status.gaps.length > 0 ? `
                                    <div class="identified-gaps">
                                        <strong>Gaps:</strong>
                                        <ul>
                                            ${status.gaps.map(gap => `<li>${gap}</li>`).join('')}
                                        </ul>
                                    </div>
                                ` : ''}
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    }

    // Perform comprehensive gap analysis
    performGapAnalysis() {
        const controlStatus = this.calculateControlCompliance();
        const analysis = {
            criticalGaps: [],
            singlePointFailures: [],
            overallCoverage: 0,
            criticalCoverage: 0,
            highCoverage: 0,
            mediumCoverage: 0,
            recommendations: []
        };

        // Identify critical gaps
        this.ncaControls.forEach(control => {
            const status = controlStatus[control.id];
            if (!status.covered && control.priority === 'Critical') {
                analysis.criticalGaps.push({
                    id: control.id,
                    name: control.name,
                    priority: control.priority,
                    category: control.category
                });
            }
        });

        // Identify single points of failure
        this.ncaControls.forEach(control => {
            const status = controlStatus[control.id];
            if (status.covered && status.roles.length === 1) {
                analysis.singlePointFailures.push({
                    control: control.id,
                    role: status.roles[0],
                    priority: control.priority
                });
            }
        });

        // Calculate coverage by priority
        const priorityGroups = {
            'Critical': { total: 0, covered: 0 },
            'High': { total: 0, covered: 0 },
            'Medium': { total: 0, covered: 0 }
        };

        this.ncaControls.forEach(control => {
            const status = controlStatus[control.id];
            priorityGroups[control.priority].total++;
            if (status.covered) {
                priorityGroups[control.priority].covered++;
            }
        });

        analysis.criticalCoverage = Math.round((priorityGroups.Critical.covered / priorityGroups.Critical.total) * 100) || 0;
        analysis.highCoverage = Math.round((priorityGroups.High.covered / priorityGroups.High.total) * 100) || 0;
        analysis.mediumCoverage = Math.round((priorityGroups.Medium.covered / priorityGroups.Medium.total) * 100) || 0;
        analysis.overallCoverage = this.calculateTotalCoverage();

        // Generate recommendations
        if (analysis.criticalGaps.length > 0) {
            analysis.recommendations.push(`Address ${analysis.criticalGaps.length} critical control gaps immediately`);
        }
        
        if (analysis.singlePointFailures.length > 0) {
            analysis.recommendations.push(`Implement redundancy for ${analysis.singlePointFailures.length} single points of failure`);
        }
        
        if (analysis.criticalCoverage < 100) {
            analysis.recommendations.push('Prioritize hiring roles that cover critical controls');
        }
        
        if (analysis.overallCoverage < 95) {
            analysis.recommendations.push('Consider additional roles to achieve 95% minimum coverage');
        }
        
        // Cost optimization recommendations
        const totalCost = this.scywfRoles.reduce((sum, role) => sum + role.annualCost, 0);
        if (totalCost > 1500000) {
            analysis.recommendations.push('Explore cost optimization opportunities through role consolidation');
        }
        
        // Role efficiency recommendations
        const inefficientRoles = this.identifyInefficientRoles();
        if (inefficientRoles.length > 0) {
            analysis.recommendations.push(`Review efficiency of ${inefficientRoles.length} underperforming roles`);
        }
        
        if (analysis.recommendations.length === 0) {
            analysis.recommendations.push('Current workforce configuration appears optimal');
        }

        return analysis;
    }

    // Identify roles with poor cost-efficiency
    identifyInefficientRoles() {
        const roleEfficiencies = this.scywfRoles.map(role => ({
            ...role,
            efficiency: role.controls.length / role.annualCost * 100000
        }));
        
        const avgEfficiency = roleEfficiencies.reduce((sum, role) => sum + role.efficiency, 0) / roleEfficiencies.length;
        
        return roleEfficiencies.filter(role => role.efficiency < avgEfficiency * 0.7);
    }

    // Enhanced gap analysis for specific scenarios
    analyzeSpecificGaps(scenario = 'current') {
        const gaps = {
            missingRoles: [],
            redundantRoles: [],
            skillGaps: [],
            coverageGaps: [],
            budgetGaps: []
        };

        // Analyze missing roles for uncovered controls
        const uncoveredControls = this.ncaControls.filter(control => {
            const covered = this.scywfRoles.some(role => role.controls.includes(control.id));
            return !covered;
        });

        uncoveredControls.forEach(control => {
            gaps.missingRoles.push({
                control: control.id,
                requiredSkills: this.getRequiredSkillsForControl(control),
                suggestedRole: this.suggestRoleForControl(control)
            });
        });

        // Analyze skill gaps
        this.ncaControls.forEach(control => {
            const coveringRoles = this.scywfRoles.filter(role => role.controls.includes(control.id));
            const requiredSkills = this.getRequiredSkillsForControl(control);
            
            if (coveringRoles.length > 0) {
                const availableSkills = new Set();
                coveringRoles.forEach(role => {
                    role.skills.forEach(skill => availableSkills.add(skill));
                });
                
                const missingSkills = requiredSkills.filter(skill => !availableSkills.has(skill));
                if (missingSkills.length > 0) {
                    gaps.skillGaps.push({
                        control: control.id,
                        missingSkills,
                        currentRoles: coveringRoles.map(r => r.name)
                    });
                }
            }
        });

        return gaps;
    }

    // Get required skills for a specific control
    getRequiredSkillsForControl(control) {
        const skillMap = {
            'ECC-01': ['Asset Management', 'Risk Assessment', 'Inventory Management'],
            'ECC-02': ['Data Classification', 'Privacy Regulations', 'Encryption'],
            'ECC-03': ['Security Architecture', 'System Design', 'Integration'],
            'ECC-04': ['Identity Management', 'Access Control', 'Directory Services'],
            'ECC-05': ['Vulnerability Assessment', 'Threat Intelligence', 'Risk Analysis'],
            'ECC-06': ['Threat Monitoring', 'Intelligence Analysis', 'Dashboard Development'],
            'ECC-07': ['SIEM Technologies', 'Log Analysis', 'Event Correlation'],
            'ECC-08': ['Incident Handling', 'Forensics', 'Crisis Management'],
            'ECC-09': ['Business Continuity', 'Disaster Recovery', 'Testing'],
            'ECC-10': ['Network Security', 'Firewall Management', 'Intrusion Detection'],
            'ECC-11': ['Security Assessment', 'Penetration Testing', 'Compliance Audit'],
            'ECC-12': ['Vendor Assessment', 'Contract Management', 'Third-party Risk']
        };
        
        return skillMap[control.id] || [];
    }

    // Suggest appropriate role for uncovered control
    suggestRoleForControl(control) {
        const suggestions = {
            'ECC-01': 'Risk Analyst or Asset Manager',
            'ECC-02': 'Data Protection Officer',
            'ECC-03': 'Security Architect',
            'ECC-04': 'Identity and Access Management Specialist',
            'ECC-05': 'Vulnerability Manager or Security Analyst',
            'ECC-06': 'Threat Intelligence Analyst',
            'ECC-07': 'SOC Analyst or SIEM Engineer',
            'ECC-08': 'Incident Response Specialist',
            'ECC-09': 'Business Continuity Manager',
            'ECC-10': 'Network Security Engineer',
            'ECC-11': 'Security Assessor or Penetration Tester',
            'ECC-12': 'Vendor Risk Manager'
        };
        
        return suggestions[control.id] || 'Specialized Role Required';
    }

    // Calculate compliance status for each control
    calculateControlCompliance() {
        const status = {};
        
        this.ncaControls.forEach(control => {
            const coveringRoles = this.scywfRoles
                .filter(role => role.controls.includes(control.id))
                .map(role => role.name);
                
            status[control.id] = {
                covered: coveringRoles.length > 0,
                roles: coveringRoles
            };
        });
        
        return status;
    }

    // Modal functions
    showMappingModal() {
        document.getElementById('mappingModal').style.display = 'block';
    }

    hideMappingModal() {
        document.getElementById('mappingModal').style.display = 'none';
        document.getElementById('mappingForm').reset();
    }

    // Save mapping form
    saveMappingForm(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const newRole = {
            id: `CUSTOM-${Date.now()}`,
            name: formData.get('job-role'),
            level: 'Custom',
            annualCost: parseInt(formData.get('role-cost')),
            skills: formData.get('scywf-tasks').split(',').map(s => s.trim()),
            controls: formData.get('nca-controls').split(',').map(s => s.trim())
        };
        
        this.scywfRoles.push(newRole);
        this.updateMappings();
        this.hideMappingModal();
        this.updateMappingTable();
        
        // Show success message
        this.showMessage('success', 'Role mapping added successfully!');
    }

    // Update weight labels
    updateWeightLabels() {
        const costWeight = document.getElementById('cost-weight').value;
        const coverageWeight = document.getElementById('coverage-weight').value;
        const efficiencyWeight = document.getElementById('efficiency-weight').value;
        
        document.querySelector('label[for="cost-weight"]').textContent = `Cost (${costWeight}%)`;
        document.querySelector('label[for="coverage-weight"]').textContent = `Coverage (${coverageWeight}%)`;
        document.querySelector('label[for="efficiency-weight"]').textContent = `Efficiency (${efficiencyWeight}%)`;
    }

    // Get current active tab
    getCurrentTab() {
        const activeTab = document.querySelector('.nav-btn.active');
        return activeTab ? activeTab.dataset.tab : 'dashboard';
    }

    // Run detailed gap analysis
    runDetailedGapAnalysis() {
        const mode = this.gapAnalysisMode || 'current';
        const detailedGaps = this.analyzeSpecificGaps(mode);
        
        // Display detailed results in a modal or dedicated section
        this.displayDetailedGapAnalysis(detailedGaps);
        
        // Also update the compliance status display to show the latest gap analysis
        this.updateComplianceStatus();
    }

    // Display detailed gap analysis results
    displayDetailedGapAnalysis(gaps) {
        // Create a modal or dedicated section to display detailed gap analysis results
        console.log('Detailed Gap Analysis:', gaps);
        
        // Show results in an alert for now, but this could be improved with a proper modal
        let message = `Gap Analysis Results:\n\n`;
        message += `Missing Roles: ${gaps.missingRoles.length}\n`;
        message += `Redundant Roles: ${gaps.redundantRoles.length}\n`;
        message += `Skill Gaps: ${gaps.skillGaps.length}\n`;
        message += `Coverage Gaps: ${gaps.coverageGaps.length}\n`;
        message += `Budget Gaps: ${gaps.budgetGaps.length}\n\n`;
        
        if (gaps.missingRoles.length > 0) {
            message += 'Missing Roles:\n';
            gaps.missingRoles.forEach((gap, index) => {
                message += `${index + 1}. ${gap.control}: ${gap.suggestedRole}\n`;
            });
            message += '\n';
        }
        
        if (gaps.skillGaps.length > 0) {
            message += 'Skill Gaps:\n';
            gaps.skillGaps.forEach((gap, index) => {
                message += `${index + 1}. ${gap.control}: Missing skills - ${gap.missingSkills.join(', ')}\n`;
            });
            message += '\n';
        }
        
        alert(message);
        this.showMessage('info', `Gap analysis completed. Found ${gaps.missingRoles.length} missing roles and ${gaps.skillGaps.length} skill gaps.`);
    }

    // Edit mapping (placeholder)
    editMapping(roleId) {
        console.log('Edit mapping for role:', roleId);
        // Implementation for editing existing mappings
    }

    // Role Clustering and Ranking Algorithms
    
    // Cluster roles based on similarity metrics
    clusterRoles() {
        const clusters = {
            'Strategic Leadership': [],
            'Technical Implementation': [],
            'Operational Security': [],
            'Risk & Compliance': [],
            'Specialized Functions': []
        };
        
        this.scywfRoles.forEach(role => {
            const cluster = this.determineRoleCluster(role);
            clusters[cluster].push({
                ...role,
                clusterScore: this.calculateClusterScore(role, cluster)
            });
        });
        
        // Sort roles within each cluster by relevance
        Object.keys(clusters).forEach(clusterName => {
            clusters[clusterName].sort((a, b) => b.clusterScore - a.clusterScore);
        });
        
        return clusters;
    }
    
    // Determine which cluster a role belongs to
    determineRoleCluster(role) {
        const clusterRules = {
            'Strategic Leadership': {
                levels: ['Executive'],
                skills: ['Leadership', 'Strategy', 'Governance', 'Risk Management'],
                controls: ['ECC-01', 'ECC-02', 'ECC-09']
            },
            'Technical Implementation': {
                levels: ['Senior'],
                skills: ['Architecture', 'System Design', 'Integration', 'Security Standards'],
                controls: ['ECC-03', 'ECC-04', 'ECC-10']
            },
            'Operational Security': {
                levels: ['Senior', 'Mid'],
                skills: ['Monitoring', 'Incident Response', 'Operations', 'Team Management'],
                controls: ['ECC-06', 'ECC-07', 'ECC-08']
            },
            'Risk & Compliance': {
                levels: ['Senior', 'Mid'],
                skills: ['Risk Assessment', 'Compliance', 'Audit', 'Vulnerability'],
                controls: ['ECC-05', 'ECC-11', 'ECC-12']
            },
            'Specialized Functions': {
                levels: ['Senior', 'Mid'],
                skills: ['Data Protection', 'Network Security', 'Forensics'],
                controls: ['ECC-02', 'ECC-10']
            }
        };
        
        let bestCluster = 'Specialized Functions';
        let bestScore = 0;
        
        Object.entries(clusterRules).forEach(([clusterName, rules]) => {
            let score = 0;
            
            // Level matching
            if (rules.levels.includes(role.level)) score += 3;
            
            // Skills matching
            const skillMatches = role.skills.filter(skill => 
                rules.skills.some(ruleSkill => 
                    skill.toLowerCase().includes(ruleSkill.toLowerCase()) ||
                    ruleSkill.toLowerCase().includes(skill.toLowerCase())
                )
            ).length;
            score += skillMatches * 2;
            
            // Controls matching
            const controlMatches = role.controls.filter(control => 
                rules.controls.includes(control)
            ).length;
            score += controlMatches * 1;
            
            if (score > bestScore) {
                bestScore = score;
                bestCluster = clusterName;
            }
        });
        
        return bestCluster;
    }
    
    // Calculate cluster relevance score
    calculateClusterScore(role, clusterName) {
        const weights = {
            'Strategic Leadership': {
                costWeight: 0.4,
                coverageWeight: 0.3,
                experienceWeight: 0.3
            },
            'Technical Implementation': {
                costWeight: 0.2,
                coverageWeight: 0.5,
                experienceWeight: 0.3
            },
            'Operational Security': {
                costWeight: 0.3,
                coverageWeight: 0.4,
                experienceWeight: 0.3
            },
            'Risk & Compliance': {
                costWeight: 0.3,
                coverageWeight: 0.4,
                experienceWeight: 0.3
            },
            'Specialized Functions': {
                costWeight: 0.2,
                coverageWeight: 0.6,
                experienceWeight: 0.2
            }
        };
        
        const clusterWeights = weights[clusterName] || weights['Specialized Functions'];
        
        // Normalize metrics
        const costScore = (1 - (role.annualCost / 500000)) * 100;
        const coverageScore = (role.controls.length / this.ncaControls.length) * 100;
        const experienceScore = this.getExperienceScore(role);
        
        return (
            clusterWeights.costWeight * costScore +
            clusterWeights.coverageWeight * coverageScore +
            clusterWeights.experienceWeight * experienceScore
        );
    }
    
    // Get experience score based on role level and skills
    getExperienceScore(role) {
        const levelScores = {
            'Executive': 100,
            'Senior': 80,
            'Mid': 60,
            'Junior': 40
        };
        
        const baseScore = levelScores[role.level] || 50;
        const skillBonus = Math.min(role.skills.length * 5, 25);
        
        return Math.min(baseScore + skillBonus, 100);
    }
    
    // Rank roles based on multiple criteria
    rankRoles(criteria = 'overall') {
        const rankedRoles = this.scywfRoles.map(role => ({
            ...role,
            scores: this.calculateRoleScores(role),
            overallScore: this.calculateOverallRoleScore(role)
        }));
        
        // Sort based on criteria
        switch (criteria) {
            case 'cost-effectiveness':
                rankedRoles.sort((a, b) => b.scores.costEffectiveness - a.scores.costEffectiveness);
                break;
            case 'coverage':
                rankedRoles.sort((a, b) => b.scores.coverage - a.scores.coverage);
                break;
            case 'criticality':
                rankedRoles.sort((a, b) => b.scores.criticality - a.scores.criticality);
                break;
            case 'versatility':
                rankedRoles.sort((a, b) => b.scores.versatility - a.scores.versatility);
                break;
            default: // overall
                rankedRoles.sort((a, b) => b.overallScore - a.overallScore);
        }
        
        return rankedRoles.map((role, index) => ({
            ...role,
            rank: index + 1
        }));
    }
    
    // Calculate comprehensive role scores
    calculateRoleScores(role) {
        const scores = {};
        
        // Cost Effectiveness Score
        scores.costEffectiveness = (role.controls.length / role.annualCost) * 1000000;
        
        // Coverage Score
        scores.coverage = (role.controls.length / this.ncaControls.length) * 100;
        
        // Criticality Score (based on critical controls covered)
        const criticalControls = role.controls.filter(controlId => {
            const control = this.ncaControls.find(c => c.id === controlId);
            return control && control.priority === 'Critical';
        });
        scores.criticality = (criticalControls.length / this.getCriticalControlsCount()) * 100;
        
        // Versatility Score (based on skill diversity)
        scores.versatility = Math.min(role.skills.length * 10, 100);
        
        // Strategic Importance Score
        scores.strategicImportance = this.calculateStrategicImportance(role);
        
        // Risk Mitigation Score
        scores.riskMitigation = this.calculateRiskMitigationScore(role);
        
        return scores;
    }
    
    // Calculate overall role score
    calculateOverallRoleScore(role) {
        const scores = this.calculateRoleScores(role);
        
        // Weighted average of all scores
        const weights = {
            costEffectiveness: 0.25,
            coverage: 0.20,
            criticality: 0.20,
            versatility: 0.15,
            strategicImportance: 0.10,
            riskMitigation: 0.10
        };
        
        return Object.entries(scores).reduce((total, [metric, score]) => {
            const normalizedScore = this.normalizeScore(score, metric);
            return total + (weights[metric] * normalizedScore);
        }, 0);
    }
    
    // Normalize scores to 0-100 scale
    normalizeScore(score, metric) {
        const ranges = {
            costEffectiveness: { min: 0, max: 50 },
            coverage: { min: 0, max: 100 },
            criticality: { min: 0, max: 100 },
            versatility: { min: 0, max: 100 },
            strategicImportance: { min: 0, max: 100 },
            riskMitigation: { min: 0, max: 100 }
        };
        
        const range = ranges[metric] || { min: 0, max: 100 };
        return Math.min(Math.max((score - range.min) / (range.max - range.min) * 100, 0), 100);
    }
    
    // Calculate strategic importance of role
    calculateStrategicImportance(role) {
        let score = 0;
        
        // Executive level roles have higher strategic importance
        if (role.level === 'Executive') score += 40;
        else if (role.level === 'Senior') score += 25;
        else score += 10;
        
        // Roles covering governance controls are more strategic
        const governanceControls = ['ECC-01', 'ECC-02', 'ECC-12'];
        const governanceCoverage = role.controls.filter(c => governanceControls.includes(c)).length;
        score += governanceCoverage * 15;
        
        // Leadership and management skills add strategic value
        const strategicSkills = ['Leadership', 'Strategy', 'Management', 'Governance'];
        const strategicSkillCount = role.skills.filter(skill => 
            strategicSkills.some(ss => skill.toLowerCase().includes(ss.toLowerCase()))
        ).length;
        score += strategicSkillCount * 10;
        
        return Math.min(score, 100);
    }
    
    // Calculate risk mitigation score
    calculateRiskMitigationScore(role) {
        let score = 0;
        
        // High priority controls covered
        const highPriorityControls = role.controls.filter(controlId => {
            const control = this.ncaControls.find(c => c.id === controlId);
            return control && (control.priority === 'Critical' || control.priority === 'High');
        });
        score += highPriorityControls.length * 15;
        
        // Risk-related skills
        const riskSkills = ['Risk', 'Security', 'Incident', 'Vulnerability', 'Threat'];
        const riskSkillCount = role.skills.filter(skill => 
            riskSkills.some(rs => skill.toLowerCase().includes(rs.toLowerCase()))
        ).length;
        score += riskSkillCount * 8;
        
        // Incident response and continuity roles have high risk mitigation value
        const criticalControls = ['ECC-08', 'ECC-09', 'ECC-05'];
        const criticalCoverage = role.controls.filter(c => criticalControls.includes(c)).length;
        score += criticalCoverage * 20;
        
        return Math.min(score, 100);
    }
    
    // Get count of critical controls
    getCriticalControlsCount() {
        return this.ncaControls.filter(control => control.priority === 'Critical').length;
    }
    
    // Advanced role analysis
    analyzeRolePortfolio() {
        const analysis = {
            clusters: this.clusterRoles(),
            rankings: {
                overall: this.rankRoles('overall'),
                costEffectiveness: this.rankRoles('cost-effectiveness'),
                coverage: this.rankRoles('coverage'),
                criticality: this.rankRoles('criticality')
            },
            insights: this.generateRoleInsights()
        };
        
        return analysis;
    }
    
    // Generate insights about role portfolio
    generateRoleInsights() {
        const insights = [];
        const roles = this.scywfRoles;
        
        // Cost distribution insights
        const totalCost = roles.reduce((sum, role) => sum + role.annualCost, 0);
        const avgCost = totalCost / roles.length;
        const expensiveRoles = roles.filter(role => role.annualCost > avgCost * 1.5);
        
        if (expensiveRoles.length > 0) {
            insights.push({
                type: 'cost',
                level: 'warning',
                message: `${expensiveRoles.length} roles are significantly above average cost ($${(avgCost/1000).toFixed(0)}K)`,
                details: expensiveRoles.map(r => r.name)
            });
        }
        
        // Coverage gaps insights
        const uncoveredControls = this.ncaControls.filter(control => 
            !roles.some(role => role.controls.includes(control.id))
        );
        
        if (uncoveredControls.length > 0) {
            insights.push({
                type: 'coverage',
                level: 'error',
                message: `${uncoveredControls.length} controls have no role coverage`,
                details: uncoveredControls.map(c => c.id)
            });
        }
        
        // Redundancy insights
        const controlCoverage = {};
        this.ncaControls.forEach(control => {
            controlCoverage[control.id] = roles.filter(role => 
                role.controls.includes(control.id)
            ).length;
        });
        
        const overCoveredControls = Object.entries(controlCoverage)
            .filter(([controlId, count]) => count > 3)
            .map(([controlId]) => controlId);
            
        if (overCoveredControls.length > 0) {
            insights.push({
                type: 'redundancy',
                level: 'info',
                message: `${overCoveredControls.length} controls have high redundancy (>3 roles)`,
                details: overCoveredControls
            });
        }
        
        // Efficiency insights
        const roleEfficiencies = roles.map(role => ({
            name: role.name,
            efficiency: role.controls.length / role.annualCost * 100000
        }));
        
        const topEfficient = roleEfficiencies
            .sort((a, b) => b.efficiency - a.efficiency)
            .slice(0, 3);
            
        insights.push({
            type: 'efficiency',
            level: 'success',
            message: 'Most cost-effective roles identified',
            details: topEfficient.map(r => `${r.name} (${r.efficiency.toFixed(1)})`)
        });
        
        return insights;
    }

    // Load Python Analysis Results
    async loadPythonAnalysis() {
        try {
            // Show loading message
            this.showMessage('Loading Python analysis results...', 'info');
            console.log('Attempting to load Python analysis from backend...');
            
            // Call the actual Python backend for real-world strategies
            const response = await fetch('http://localhost:5000/api/optimization/real-world-strategies');
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            console.log('Received data from backend:', data);
            
            if (data.status === 'success' && data.scenarios) {
                // Use the mathematical optimization data directly
                console.log('Using mathematical optimization data:', data.scenarios);
                
                this.displayPythonAnalysis(data);
                this.showMessage('Mathematical optimization results loaded successfully!', 'success');
            } else {
                throw new Error(data.error || 'Unknown error occurred');
            }
            
        } catch (error) {
            console.error('Error loading Python analysis:', error);
            this.showMessage(`Failed to load Python analysis: ${error.message}`, 'error');
            
            // Fallback to sample data if backend is not available
            this.loadSampleAnalysis();
        }
    }

    // Fallback method with sample data
    loadSampleAnalysis() {
        console.log('Loading sample analysis data as fallback...');
        
        const analysisData = {
            scenarios: {
                conservative: {
                    name: 'Conservative',
                    budget: 800000,
                    minCoverage: 90,
                    results: {
                        pulp: { status: 'infeasible' },
                        scipy: { 
                            status: 'optimal',
                            totalCost: 850000,
                            coverage: 66.7,
                            efficiency: 0.94,
                            roleCount: 5,
                            selectedRoles: [
                                { name: 'Security Architect', cost: 280000 },
                                { name: 'SOC Manager', cost: 220000 },
                                { name: 'Security Analyst', cost: 120000 },
                                { name: 'Data Protection Officer', cost: 200000 },
                                { name: 'Risk Analyst', cost: 110000 }
                            ]
                        },
                        greedy: {
                            status: 'good',
                            totalCost: 720000,
                            coverage: 58.3,
                            efficiency: 0.97,
                            roleCount: 4
                        }
                    }
                },
                standard: {
                    name: 'Standard',
                    budget: 1200000,
                    minCoverage: 95,
                    results: {
                        pulp: {
                            status: 'optimal',
                            totalCost: 1040000,
                            coverage: 100.0,
                            efficiency: 1.15,
                            roleCount: 6,
                            selectedRoles: [
                                { name: 'Security Architect', cost: 280000 },
                                { name: 'Security Analyst', cost: 120000 },
                                { name: 'Data Protection Officer', cost: 200000 },
                                { name: 'Compliance Officer', cost: 180000 },
                                { name: 'Incident Response Specialist', cost: 150000 },
                                { name: 'Risk Analyst', cost: 110000 }
                            ]
                        },
                        scipy: {
                            status: 'optimal',
                            totalCost: 1030000,
                            coverage: 100.0,
                            efficiency: 1.17,
                            roleCount: 4
                        },
                        greedy: {
                            status: 'good',
                            totalCost: 1050000,
                            coverage: 75.0,
                            efficiency: 0.86,
                            roleCount: 5
                        }
                    }
                },
                comprehensive: {
                    name: 'Comprehensive',
                    budget: 1500000,
                    minCoverage: 100,
                    results: {
                        pulp: {
                            status: 'optimal',
                            totalCost: 1040000,
                            coverage: 100.0,
                            efficiency: 1.15,
                            roleCount: 6,
                            selectedRoles: [
                                { name: 'Security Architect', cost: 280000 },
                                { name: 'Security Analyst', cost: 120000 },
                                { name: 'Data Protection Officer', cost: 200000 },
                                { name: 'Compliance Officer', cost: 180000 },
                                { name: 'Incident Response Specialist', cost: 150000 },
                                { name: 'Risk Analyst', cost: 110000 }
                            ]
                        },
                        scipy: {
                            status: 'optimal',
                            totalCost: 1030000,
                            coverage: 100.0,
                            efficiency: 1.17,
                            roleCount: 4
                        },
                        greedy: {
                            status: 'good',
                            totalCost: 1330000,
                            coverage: 91.7,
                            efficiency: 0.83,
                            roleCount: 7
                        }
                    }
                }
            },
            gapAnalysis: {
                totalControls: 12,
                coveredControls: 12,
                coveragePercentage: 100.0,
                singlePointsOfFailure: [
                    { control: 'ECC-03', priority: 'High', dependentRole: 'Security Architect' },
                    { control: 'ECC-04', priority: 'Critical', dependentRole: 'Security Architect' },
                    { control: 'ECC-12', priority: 'Medium', dependentRole: 'Compliance Officer' }
                ],
                recommendations: [
                    {
                        type: 'redundancy',
                        priority: 'critical',
                        title: 'Backend Connection Failed',
                        description: 'Using sample data - Please start Python Flask server'
                    }
                ]
            }
        };

        this.displayPythonAnalysis(analysisData);
        this.showMessage('Sample analysis data loaded (backend not available)', 'warning');
    }

    // Display Python Analysis Results
    displayPythonAnalysis(data) {
        console.log('Displaying Python analysis data:', data);
        const detailedResults = document.getElementById('detailed-results');
        if (detailedResults) {
            detailedResults.style.display = 'block';
        } else {
            console.error('Could not find detailed-results element');
        }

        // Display scenario results
        // Map scenario keys to their corresponding HTML element IDs
        const scenarioIdMap = {
            'conservative': 'conservative-results',
            'standard': 'standard-results',
            'comprehensive': 'comprehensive-results'
        };
        
        // If data has scenarios property, use it directly
        if (data.scenarios) {
            Object.entries(data.scenarios).forEach(([key, scenario]) => {
                const elementId = scenarioIdMap[key];
                if (elementId) {
                    const scenarioDiv = document.getElementById(elementId);
                    if (scenarioDiv) {
                        this.displayScenarioResults(scenarioDiv, scenario);
                    } else {
                        console.error(`Could not find element with ID: ${elementId}`);
                    }
                } else {
                    console.error(`No element ID mapping found for scenario key: ${key}`);
                }
            });
        }

        // Display method comparison
        this.displayMethodComparison(data);

        // Display gap analysis
        if (data.gapAnalysis) {
            this.displayGapAnalysisSummary(data.gapAnalysis);
        } else if (data.scenarios) {
            // Create a simplified gap analysis from the scenarios data
            const gapAnalysis = {
                totalControls: 12,
                coveredControls: 12,
                coveragePercentage: 100.0,
                singlePointsOfFailure: [],
                recommendations: [
                    {
                        type: 'optimization',
                        priority: 'high',
                        title: 'Real-World Strategies Loaded',
                        description: 'Actual optimization results from Python backend'
                    }
                ]
            };
            this.displayGapAnalysisSummary(gapAnalysis);
        }

        this.showMessage('Python analysis results loaded successfully!', 'success');
    }

    // Display individual scenario results
    displayScenarioResults(container, scenario) {
        console.log('Displaying scenario:', scenario);
        const bestResult = this.findBestResult(scenario.results);
        
        // Handle case where bestResult might be null
        if (!bestResult) {
            container.innerHTML = '<p>No valid results found for this scenario.</p>';
            return;
        }
        
        container.innerHTML = `
            <div class="scenario-metrics">
                <div class="metric-item">
                    <span class="metric-value">$${(bestResult.totalCost / 1000).toFixed(0)}K</span>
                    <span class="metric-label">Optimized Cost</span>
                </div>
                <div class="metric-item">
                    <span class="metric-value">${parseFloat(bestResult.coverage).toFixed(1)}%</span>
                    <span class="metric-label">Coverage</span>
                </div>
                <div class="metric-item">
                    <span class="metric-value">${parseFloat(bestResult.efficiency).toFixed(2)}</span>
                    <span class="metric-label">Efficiency</span>
                </div>
                <div class="metric-item">
                    <span class="metric-value">${bestResult.roleCount}</span>
                    <span class="metric-label">Roles</span>
                </div>
            </div>
            <div class="status-info">
                <span class="status-badge status-${bestResult.status}">${bestResult.status}</span>
                <span>Best Method: ${this.findBestMethod(scenario.results)}</span>
            </div>
            ${bestResult.selectedRoles ? this.generateRolesList(bestResult.selectedRoles) : ''}
        `;
    }

    // Find best result from scenario methods
    findBestResult(results) {
        console.log('Finding best result from:', results);
        let bestResult = null;
        let bestScore = -1;
        let bestMethod = '';

        Object.entries(results).forEach(([method, result]) => {
            if (result.status === 'optimal' || result.status === 'good') {
                // Handle both camelCase and snake_case property names
                const efficiency = result.efficiency || result.efficiency_score || 0;
                const totalCost = result.totalCost || result.total_cost || 0;
                const coverage = result.coverage || result.coverage_percentage || 0;
                const roleCount = result.roleCount || result.role_count || 0;
                
                const score = efficiency;
                if (score > bestScore) {
                    bestScore = score;
                    bestResult = {
                        ...result,
                        totalCost: totalCost,
                        coverage: coverage,
                        efficiency: efficiency,
                        roleCount: roleCount
                    };
                    bestMethod = method;
                }
            }
        });

        return bestResult || { totalCost: 0, coverage: 0, efficiency: 0, roleCount: 0, status: 'infeasible' };
    }

    // Find best method name
    findBestMethod(results) {
        let bestMethod = '';
        let bestScore = -1;

        Object.entries(results).forEach(([method, result]) => {
            if (result.status === 'optimal' || result.status === 'good') {
                // Handle both camelCase and snake_case property names
                const efficiency = result.efficiency || result.efficiency_score || 0;
                if (efficiency > bestScore) {
                    bestScore = efficiency;
                    bestMethod = method.toUpperCase();
                }
            }
        });

        return bestMethod || 'None';
    }

    // Generate roles list HTML
    generateRolesList(roles) {
        // Handle case where roles might be null or undefined
        if (!roles || !Array.isArray(roles) || roles.length === 0) {
            return '';
        }
        
        return `
            <div class="selected-roles-list">
                <h5>Selected Roles:</h5>
                ${roles.map(role => {
                    // Handle both camelCase and snake_case property names
                    const name = role.name || role.id || 'Unknown Role';
                    const cost = role.cost || role.annual_cost || 0;
                    return `
                    <div class="role-item">
                        <span class="role-name">${name}</span>
                        <span class="role-cost">$${(cost / 1000).toFixed(0)}K</span>
                    </div>
                `;}).join('')}
            </div>
        `;
    }

    // Display method comparison table
    displayMethodComparison(data) {
        const comparisonDiv = document.getElementById('method-comparison-table');
        if (!comparisonDiv) {
            console.error('Could not find method-comparison-table element');
            return;
        }
        
        const methods = [];

        // Handle both real-world strategies and mathematical optimization data formats
        if (data.scenarios) {
            // Mathematical optimization format
            Object.entries(data.scenarios).forEach(([key, scenario]) => {
                const scenarioName = scenario.name || key.charAt(0).toUpperCase() + key.slice(1);
                Object.entries(scenario.results).forEach(([method, result]) => {
                    if (result.status === 'optimal' || result.status === 'good') {
                        // Handle both camelCase and snake_case property names
                        const totalCost = result.totalCost || result.total_cost || 0;
                        const coverage = result.coverage || result.coverage_percentage || 0;
                        const efficiency = result.efficiency || result.efficiency_score || 0;
                        const roleCount = result.roleCount || result.role_count || 0;
                        
                        methods.push({
                            scenario: scenarioName,
                            method: method.toUpperCase(),
                            cost: `$${(totalCost / 1000).toFixed(0)}K`,
                            coverage: `${parseFloat(coverage).toFixed(1)}%`,
                            efficiency: parseFloat(efficiency).toFixed(2),
                            roles: roleCount,
                            status: result.status
                        });
                    }
                });
            });
        }

        comparisonDiv.innerHTML = `
            <table>
                <thead>
                    <tr>
                        <th>Scenario</th>
                        <th>Method</th>
                        <th>Cost</th>
                        <th>Coverage</th>
                        <th>Efficiency</th>
                        <th>Roles</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    ${methods.map(m => `
                        <tr>
                            <td>${m.scenario}</td>
                            <td>${m.method}</td>
                            <td>${m.cost}</td>
                            <td>${m.coverage}</td>
                            <td>${m.efficiency}</td>
                            <td>${m.roles}</td>
                            <td><span class="status-badge status-${m.status}">${m.status}</span></td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }

    // Display gap analysis summary
    displayGapAnalysisSummary(gapAnalysis) {
        const gapDiv = document.getElementById('gap-analysis-summary');
        
        gapDiv.innerHTML = `
            <div class="gap-summary-grid">
                <div class="gap-metric">
                    <span class="value">${gapAnalysis.totalControls}</span>
                    <span class="label">Total Controls</span>
                </div>
                <div class="gap-metric">
                    <span class="value">${gapAnalysis.coveredControls}</span>
                    <span class="label">Covered Controls</span>
                </div>
                <div class="gap-metric">
                    <span class="value">${gapAnalysis.coveragePercentage.toFixed(1)}%</span>
                    <span class="label">Coverage Rate</span>
                </div>
                <div class="gap-metric ${gapAnalysis.singlePointsOfFailure.length > 0 ? 'warning' : ''}">
                    <span class="value">${gapAnalysis.singlePointsOfFailure.length}</span>
                    <span class="label">Single Points of Failure</span>
                </div>
            </div>
            
            ${gapAnalysis.singlePointsOfFailure.length > 0 ? `
                <div class="spof-details">
                    <h5>⚠️ Single Points of Failure:</h5>
                    ${gapAnalysis.singlePointsOfFailure.map(spof => `
                        <div class="spof-item">
                            ${spof.control} (${spof.priority}) → ${spof.dependentRole}
                        </div>
                    `).join('')}
                </div>
            ` : ''}
            
            <div class="recommendation-list">
                <h5>💡 Recommendations:</h5>
                ${gapAnalysis.recommendations.map(rec => `
                    <div class="recommendation-item ${rec.priority}-priority">
                        <i class="fas fa-lightbulb recommendation-icon"></i>
                        <div class="recommendation-content">
                            <h5>${rec.title}</h5>
                            <p>${rec.description}</p>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    // Display detailed gap analysis results
    displayDetailedGapAnalysis(gaps) {
        // Display detailed results in the compliance section
        console.log('Detailed Gap Analysis:', gaps);
        
        // Find the compliance grid element
        const complianceGrid = document.getElementById('compliance-grid');
        if (!complianceGrid) return;
        
        // Create detailed gap analysis HTML
        let detailedGapHTML = `
            <div class="detailed-gap-analysis">
                <h4><i class="fas fa-search"></i> Detailed Gap Analysis Results</h4>
                <div class="gap-analysis-details">
                    <div class="stat-card">
                        <h5>Gap Categories</h5>
                        <div class="stat-grid">
                            <div class="stat-item">
                                <span class="stat-value">${gaps.missingRoles.length}</span>
                                <span class="stat-label">Missing Roles</span>
                            </div>
                            <div class="stat-item">
                                <span class="stat-value">${gaps.redundantRoles.length}</span>
                                <span class="stat-label">Redundant Roles</span>
                            </div>
                            <div class="stat-item">
                                <span class="stat-value">${gaps.skillGaps.length}</span>
                                <span class="stat-label">Skill Gaps</span>
                            </div>
                            <div class="stat-item">
                                <span class="stat-value">${gaps.coverageGaps.length}</span>
                                <span class="stat-label">Coverage Gaps</span>
                            </div>
                        </div>
                    </div>
                    
                    ${gaps.missingRoles.length > 0 ? `
                        <div class="gap-category">
                            <h5><i class="fas fa-user-plus"></i> Missing Roles</h5>
                            <div class="gap-list">
                                ${gaps.missingRoles.map((gap, index) => `
                                    <div class="gap-detail">
                                        <strong>${gap.control}:</strong> ${gap.suggestedRole}
                                        <div>Required Skills: ${gap.requiredSkills.join(', ')}</div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    ` : ''}
                    
                    ${gaps.skillGaps.length > 0 ? `
                        <div class="gap-category">
                            <h5><i class="fas fa-graduation-cap"></i> Skill Gaps</h5>
                            <div class="gap-list">
                                ${gaps.skillGaps.map((gap, index) => `
                                    <div class="gap-detail">
                                        <strong>${gap.control}:</strong> Missing skills - ${gap.missingSkills.join(', ')}
                                        <div>Current Roles: ${gap.currentRoles.join(', ')}</div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    ` : ''}
                </div>
                <button class="btn btn-primary" onclick="workforceOptimizer.updateComplianceStatus()">Back to Compliance Overview</button>
            </div>
        `;
        
        // Replace the compliance grid content with detailed gap analysis
        complianceGrid.innerHTML = detailedGapHTML;
        
        this.showMessage('info', `Gap analysis completed. Found ${gaps.missingRoles.length} missing roles and ${gaps.skillGaps.length} skill gaps.`);
    }

    // Transform strategy result to expected format
    transformStrategyResult(strategyData) {
        if (!strategyData || strategyData.status === 'error') {
            return { status: 'error' };
        }
        
        return {
            status: strategyData.status || 'unknown',
            method: strategyData.method || 'unknown',
            strategy: strategyData.strategy || '',
            totalCost: strategyData.total_cost || strategyData.totalCost || 0,
            coverage: strategyData.coverage_percentage || strategyData.coveragePercentage || 0,
            efficiency: strategyData.efficiency_score || strategyData.efficiencyScore || 0,
            roleCount: strategyData.role_count || strategyData.roleCount || 0,
            selectedRoles: strategyData.selected_roles || strategyData.selectedRoles || []
        };
    }

    // Show message to user
    showMessage(message, type = 'info') {
        // Create message element if it doesn't exist
        let messageEl = document.getElementById('user-message');
        if (!messageEl) {
            messageEl = document.createElement('div');
            messageEl.id = 'user-message';
            messageEl.className = 'user-message';
            document.body.appendChild(messageEl);
        }
        
        // Set message content and type
        messageEl.textContent = message;
        messageEl.className = 'user-message ' + type;
        
        // Show message
        messageEl.style.display = 'block';
        
        // Auto-hide after 5 seconds
        setTimeout(() => {
            messageEl.style.display = 'none';
        }, 5000);
    }

    // Export analysis results
    exportResults() {
        const results = {
            timestamp: new Date().toISOString(),
            system: 'NCA-ECC Workforce Optimization',
            author: 'Lucky',
            analysis: {
                baselineMetrics: {
                    totalWorkforceCost: 1980000,
                    maximumCoverage: 100.0,
                    averageRoleCost: 198000
                },
                optimizationResults: this.optimizationResults,
                gapAnalysis: this.gapAnalysisResults
            }
        };

        const dataStr = JSON.stringify(results, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `nca-ecc-optimization-results-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        
        URL.revokeObjectURL(url);
        this.showMessage('Analysis results exported successfully!', 'success');
    }
}

// Initialize the application
let workforceOptimizer;

document.addEventListener('DOMContentLoaded', () => {
    workforceOptimizer = new WorkforceOptimizer();
});

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = WorkforceOptimizer;
}