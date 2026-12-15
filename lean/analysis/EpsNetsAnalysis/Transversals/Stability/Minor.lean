module

public import EpsNetsAnalysis.Transversals.Stability.RowBound
public import EpsNetsAnalysis.Transversals.Stability.Transfer
public import EpsNetsAnalysis.Transversals.Stability.Square

@[expose] public section

namespace EpsNets3D.Transversals.Stability
noncomputable section
open scoped Classical
open Finset Nav Filter Topology

variable {I : Type} {d : ℕ} {v : I → Space d} {S : Finset I}


def cost (d : ℕ) (B δ : ℝ) :=
  (Fintype.card (Equiv.Perm (Fin (d+2))):ℝ) * (2*(9*B))^(d+2) * (5*δ*B)

variable [Fintype I] {δ B : ℝ} {w : I → Space d} {U : Fin (d+2) → Coeff d}

theorem check_minors (n : d+1 ≤ Fintype.card I) (q : 1 ≤ B)
    (b : ∀ j, ‖U j‖ ≤ B) (p : 0 ≤ δ) (z : δ ≤ 1) (a : ∀ i, ‖v i‖ ≤ 1)
    (g : ∀ x : Fin (d+2) ↪ Option I, cost d B δ < |(square (lifted v) U x).det|)
    (e : ∀ i, ‖w i-v i‖ ≤ δ) : Free (lifted w) := by
  refine Free.of_det (U:=U) (by simp [Coeff,Nav.Space,Module.finrank_prod])
    (by rw [Fintype.card_option];omega) ?_
  intro x t
  have h := shifted v w a z e
  have y : 0 < B := by linarith
  have f (r : I → Space d) (t : ∀ i, ‖r i‖ ≤ 2) (i j) :
      |square (lifted r) U x i j| ≤ 9*B :=
    (row_bound _ t (x i) (U j)).trans (mul_le_mul_of_nonneg_left (b j) (by norm_num))
  have l (i j) : |square (lifted w) U x i j-square (lifted v) U x i j| ≤ 5*δ*B := by
    change |lifted w (x i) (U j) - lifted v (x i) (U j)| ≤ _
    cases x i with
    | none =>
      change |(U j).2.2-(U j).2.2| ≤ _
      rw [sub_self,abs_zero]
      positivity
    | some i =>
      exact (vary _ _ (a i) (h i) _).trans (mul_le_mul
        (mul_le_mul_of_nonneg_left (e i) (by norm_num)) (b j) (by positivity) (by positivity))
  have k := det_diff (by positivity) (by linarith) (f w h) (f v (fun i => by linarith [a i])) l
  rw [t,zero_sub,abs_neg,Fintype.card_fin] at k
  exact (g x).not_ge k

/-- 由初始增广行列式的统一离零量直接推出舍入后的球迹双向等价。 -/
theorem dyadic_minors {J : Type} (h : 0 < d) (n : d+1 ≤ Fintype.card I)
    (q : 1 ≤ B) (b : ∀ j, ‖U j‖ ≤ B) (p : 0 ≤ δ) (z : δ ≤ 1) (a : ∀ i, ‖v i‖ ≤ 1)
    (g : ∀ x : Fin (d+2) ↪ Option I, cost d B δ < |(square (lifted v) U x).det|)
    (e : ∀ i, ‖w i-v i‖ ≤ δ) (u : J ↪ I) (T : Finset J) :
    OpenTrace (v ∘ u) T ↔ OpenTrace (w ∘ u) T := by
  let P : Set.Icc (0:ℝ) 1 → I → Space d := fun t i => v i + (t:ℝ) • (w i-v i)
  have c (i) : Continuous (fun t => P t i) := by unfold P;fun_prop
  have r (t) (i) : ‖P t i - v i‖ ≤ δ := by
    simp only [P,add_sub_cancel_left,norm_smul,Real.norm_eq_abs,abs_of_nonneg t.property.1]
    exact (mul_le_of_le_one_left (by positivity) t.property.2).trans (e i)
  have f (t) := check_minors n q b p z a g (r t)
  have k := restriction h f c ⟨0,by simp⟩ ⟨1,by simp⟩ u T
  simpa [P,Function.comp_def] using k

end
end EpsNets3D.Transversals.Stability
