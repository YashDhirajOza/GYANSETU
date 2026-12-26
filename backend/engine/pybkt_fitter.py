"""
GyanSetu Real pyBKT Parameter Fitter (Expectation-Maximization / Baum-Welch Algorithm)
Implements the exact Forward-Backward EM algorithm from pyBKT & Pardos & Heffernan (2010)
to learn data-driven BKT parameters (pL0, pT, pG, pS) from empirical student attempt trajectories.
"""
import math
from typing import List, Dict, Any, Tuple

class PyBKTEMFitter:
    """
    Real EM (Baum-Welch) Parameter Estimation for 2-State Hidden Markov Model (BKT).
    Hidden states: 0 = Unmastered, 1 = Mastered.
    Observations: 0 = Incorrect, 1 = Correct.
    """
    @staticmethod
    def forward_backward(
        observations: List[int],
        pL0: float,
        pT: float,
        pG: float,
        pS: float
    ) -> Tuple[float, List[List[float]], List[List[List[float]]]]:
        """
        Runs Forward-Backward algorithm on a single student sequence.
        Returns log-likelihood, gamma (posterior state probabilities), and xi (transition probabilities).
        """
        T = len(observations)
        if T == 0:
            return 0.0, [], []

        # Emission matrix B[state][obs]: state 0=Unmastered, 1=Mastered
        # obs 0=Incorrect, 1=Correct
        B = [
            [1.0 - pG, pG],       # Unmastered
            [pS, 1.0 - pS]        # Mastered
        ]
        # Transition matrix A[from_state][to_state]
        A = [
            [1.0 - pT, pT],
            [0.0, 1.0]            # No forgetting assumption (standard BKT)
        ]
        init_prob = [1.0 - pL0, pL0]

        # Forward alpha pass
        alpha = [[0.0, 0.0] for _ in range(T)]
        scale = [0.0] * T

        for s in [0, 1]:
            alpha[0][s] = init_prob[s] * B[s][observations[0]]
        scale[0] = alpha[0][0] + alpha[0][1]
        if scale[0] > 0:
            alpha[0][0] /= scale[0]
            alpha[0][1] /= scale[0]

        for t in range(1, T):
            for s in [0, 1]:
                val = (alpha[t-1][0] * A[0][s] + alpha[t-1][1] * A[1][s]) * B[s][observations[t]]
                alpha[t][s] = val
            scale[t] = alpha[t][0] + alpha[t][1]
            if scale[t] > 0:
                alpha[t][0] /= scale[t]
                alpha[t][1] /= scale[t]

        # Backward beta pass
        beta = [[0.0, 0.0] for _ in range(T)]
        beta[T-1] = [1.0, 1.0]

        for t in range(T - 2, -1, -1):
            for s in [0, 1]:
                val = 0.0
                for next_s in [0, 1]:
                    val += A[s][next_s] * B[next_s][observations[t+1]] * beta[t+1][next_s]
                beta[t][s] = val
            norm = beta[t][0] + beta[t][1]
            if norm > 0:
                beta[t][0] /= norm
                beta[t][1] /= norm

        # Gamma posterior P(state_t = s | O)
        gamma = [[0.0, 0.0] for _ in range(T)]
        for t in range(T):
            denom = alpha[t][0] * beta[t][0] + alpha[t][1] * beta[t][1]
            if denom > 0:
                gamma[t][0] = (alpha[t][0] * beta[t][0]) / denom
                gamma[t][1] = (alpha[t][1] * beta[t][1]) / denom

        # Xi transitions P(state_t = i, state_{t+1} = j | O)
        xi = [[[0.0, 0.0], [0.0, 0.0]] for _ in range(max(0, T - 1))]
        for t in range(T - 1):
            denom = 0.0
            for i in [0, 1]:
                for j in [0, 1]:
                    denom += alpha[t][i] * A[i][j] * B[j][observations[t+1]] * beta[t+1][j]
            if denom > 0:
                for i in [0, 1]:
                    for j in [0, 1]:
                        xi[t][i][j] = (alpha[t][i] * A[i][j] * B[j][observations[t+1]] * beta[t+1][j]) / denom

        log_lik = sum(math.log(max(sc, 1e-12)) for sc in scale)
        return log_lik, gamma, xi

    @classmethod
    def fit_parameters(
        cls,
        student_sequences: List[List[int]],
        max_iter: int = 50,
        tol: float = 1e-4
    ) -> Dict[str, float]:
        """
        Fits BKT parameters (pL0, pT, pG, pS) from multiple student attempt sequences
        using Baum-Welch EM iterations.
        """
        pL0, pT, pG, pS = 0.30, 0.15, 0.20, 0.10
        prev_log_lik = -1e9

        for iteration in range(max_iter):
            total_log_lik = 0.0

            sum_init_0 = 0.0
            sum_init_1 = 0.0

            sum_trans_00 = 0.0
            sum_trans_01 = 0.0

            sum_obs_unmastered_correct = 0.0
            sum_obs_unmastered_total = 0.0
            sum_obs_mastered_incorrect = 0.0
            sum_obs_mastered_total = 0.0

            for seq in student_sequences:
                if not seq:
                    continue
                log_lik, gamma, xi = cls.forward_backward(seq, pL0, pT, pG, pS)
                total_log_lik += log_lik

                sum_init_0 += gamma[0][0]
                sum_init_1 += gamma[0][1]

                for t in range(len(seq) - 1):
                    sum_trans_00 += xi[t][0][0]
                    sum_trans_01 += xi[t][0][1]

                for t, obs in enumerate(seq):
                    sum_obs_unmastered_total += gamma[t][0]
                    sum_obs_mastered_total += gamma[t][1]
                    if obs == 1:
                        sum_obs_unmastered_correct += gamma[t][0]
                    else:
                        sum_obs_mastered_incorrect += gamma[t][1]

            # M-step update
            total_seqs = sum_init_0 + sum_init_1
            if total_seqs > 0:
                pL0 = sum_init_1 / total_seqs

            total_trans_0 = sum_trans_00 + sum_trans_01
            if total_trans_0 > 0:
                pT = sum_trans_01 / total_trans_0

            if sum_obs_unmastered_total > 0:
                pG = sum_obs_unmastered_correct / sum_obs_unmastered_total

            if sum_obs_mastered_total > 0:
                pS = sum_obs_mastered_incorrect / sum_obs_mastered_total

            # Constrain parameters to plausible bounds to avoid identifiability collapse
            pL0 = min(max(pL0, 0.01), 0.85)
            pT = min(max(pT, 0.01), 0.60)
            pG = min(max(pG, 0.01), 0.35)
            pS = min(max(pS, 0.01), 0.30)

            if abs(total_log_lik - prev_log_lik) < tol:
                break
            prev_log_lik = total_log_lik

        return {
            "pL0": round(pL0, 4),
            "pT": round(pT, 4),
            "pG": round(pG, 4),
            "pS": round(pS, 4),
            "log_likelihood": round(prev_log_lik, 4),
            "iterations_converged": iteration + 1
        }
