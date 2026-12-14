module

public import EpsNetsAnalysis.Transversals.Remaining.RecordRecovery
public import EpsNetsAnalysis.Transversals.Energy.Small

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset IntervalCheck
open scoped Classical
noncomputable section

open Prob Nav Terminal

variable {I J : Type} [Fintype I] {p : Law I} {R : I → J → Prop}

variable {q : ℝ}

theorem Rich.solvable (h : Rich R p q) (x : 0 < q) : Solvable R := by
  intro j
  by_contra! e
  have b := h j
  simp [load,e] at b
  exact x.not_ge b

theorem Rich.mono {u : ℝ} (h : Rich R p q) (e : u ≤ q) : Rich R p u :=
  fun j => e.trans (h j)

theorem Rich.one (h : Rich R p q) (n : 0 < opt R) : q ≤ 1 := by
  have ne : Nonempty J := by
    by_contra! z
    have s : Cover R ∅ := fun j => isEmptyElim j
    simpa using n.trans_le s.opt_le
  obtain ⟨j⟩ := ne
  exact (h j).trans ((load_le p.nonneg).trans_eq p.total)

theorem Rich.four (h : Rich R p q) (x : 3/4 < q) (S : Finset J) (c : #S ≤ 4) :
    ∃ i, ∀ j ∈ S, R i j := by
  by_contra! e
  let f : I → J → ℝ := fun i j => if R i j then 0 else 1
  have a : (1:ℝ) ≤ ∑ j ∈ S, p.avg (fun i => f i j) := by
    rw [← p.avg_sum]
    refine (p.avg_const 1).symm.le.trans (p.avg_le ?_)
    intro i
    obtain ⟨j,b,r⟩ := e i
    have u : f i j = 1 := by simp [f,r]
    exact u.symm.le.trans (single_le_sum (f:=f i) (by intro k _;unfold f;split <;> norm_num) b)
  have g (j : J) : p.avg (fun i => f i j) ≤ 1-q := by
    have v : p.avg (fun i => f i j) = 1 - load R p.mass j := by
      have n : (fun i => f i j) = fun i => (1:ℝ) - (if R i j then 1 else 0) := by
        funext i
        unfold f
        split <;> norm_num
      rw [n,Law.avg_sub,Law.avg_const]
      simp [Law.avg,load,sum_filter]
    rw [v]
    exact sub_le_sub_left (h j) _
  have k := a.trans (sum_le_sum (fun j _ => g j))
  rw [sum_const,nsmul_eq_mul] at k
  have f0 : (S.card:ℝ) ≤ 4 := by exact_mod_cast c
  by_cases t : #S = 0
  · norm_num [t] at k
  have z : (0:ℝ) < S.card := by exact_mod_cast Nat.pos_of_ne_zero t
  linarith [mul_pos z (sub_pos.mpr x)]

end
end EpsNets3D.Transversals.Records
