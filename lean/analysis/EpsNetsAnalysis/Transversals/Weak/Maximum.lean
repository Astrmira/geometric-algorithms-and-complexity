module

public import EpsNetsAnalysis.Transversals.Weak.Buckets

@[expose] public section

namespace EpsNets3D.Transversals.Weak
noncomputable section
open scoped Classical
open Finset

open TwoB TwoB.Upper

variable {l h ε : ℝ}

def sizes (l h ε : ℝ) (P : Finset Pt) :=
  {n : ℕ | ∃ N : Finset Pt, net l h ε P N ∧ N.card = n}

def minima (l h ε : ℝ) :=
  {n : ℕ | ∃ P : Finset Pt, P.Nonempty ∧ sInf (sizes l h ε P) = n}

def maximum (l h ε : ℝ) := sSup (minima l h ε)

theorem sharp_weak (hl : 0 < l) (lh : l < h) (ep : 0 < ε) (eu : ε ≤ 1)
    (j : ℕ) (hi : h ≤ 2^(j+1)*l) :
    (∃ P N : Finset Pt, P.Nonempty ∧ net l h ε P N ∧ N.card = maximum l h ε ∧
      ∀ T, net l h ε P T → N.card ≤ T.card) ∧
    (∀ P : Finset Pt, P.Nonempty → ∃ N, net l h ε P N ∧ N.card ≤ maximum l h ε) ∧
    ⌊1/ε⌋₊ ≤ maximum l h ε ∧ maximum l h ε ≤ 625*(j+1)*⌊1/ε⌋₊ := by
  have ex (P) (u : Finset.Nonempty P) : (sizes l h ε P).Nonempty := by
    obtain ⟨N,n,_⟩ := upper P u ep hl j hi
    exact ⟨_,N,n,rfl⟩
  have lim (n) (e : n ∈ minima l h ε) : n ≤ 625*(j+1)*⌊1/ε⌋₊ := by
    obtain ⟨P,p,rfl⟩ := e
    obtain ⟨N,a,b⟩ := upper P p ep hl j hi
    exact (Nat.sInf_le (s := sizes l h ε P) (show N.card ∈ _ from ⟨N,a,rfl⟩)).trans b
  have bound : BddAbove (minima l h ε) := ⟨_,fun n h => lim n h⟩
  obtain ⟨U,u,b⟩ := lower hl lh ep eu
  have a : sInf (sizes l h ε U) ∈ minima l h ε := ⟨U,u,rfl⟩
  have top : maximum l h ε ∈ minima l h ε := Nat.sSup_mem ⟨_,a⟩ bound
  refine ⟨?_,?_,?_,lim _ top⟩
  · obtain ⟨P,p,e⟩ := top
    obtain ⟨N,n,v⟩ := Nat.sInf_mem (ex P p)
    refine ⟨P,N,p,n,v.trans e,fun T t => ?_⟩
    rw [v]
    exact Nat.sInf_le (s := sizes l h ε P) ⟨T,t,rfl⟩
  · intro P p
    obtain ⟨N,n,v⟩ := Nat.sInf_mem (ex P p)
    exact ⟨N,n,v.le.trans (le_csSup bound (show sInf (sizes l h ε P) ∈ _ from ⟨P,p,rfl⟩))⟩
  · obtain ⟨N,n,v⟩ := Nat.sInf_mem (ex U u)
    exact (b N n).trans (v.le.trans (le_csSup bound a))

/-- 每个正宽固定区间的弱网最坏尺寸为线性阶，常数按半轴比的二进层数计算。 -/
theorem weak_order (hl : 0 < l) (lh : l < h) :
    ∃ j : ℕ, 2^j*l ≤ h ∧ h < 2^(j+1)*l ∧
      ∀ ε : ℝ, 0 < ε → ε ≤ 1 →
      ⌊1/ε⌋₊ ≤ maximum l h ε ∧ maximum l h ε ≤ 625*(j+1)*⌊1/ε⌋₊ := by
  obtain ⟨j,v,w⟩ := exists_nat_pow_near (x := h/l) (y := (2:ℝ))
    ((le_div_iff₀ hl).mpr (by simpa using lh.le)) (by norm_num)
  exact ⟨j,(le_div_iff₀ hl).mp v,(div_lt_iff₀ hl).mp w,fun _ ep eu =>
    (sharp_weak hl lh ep eu j ((div_lt_iff₀ hl).mp w).le).2.2⟩

end
end EpsNets3D.Transversals.Weak
