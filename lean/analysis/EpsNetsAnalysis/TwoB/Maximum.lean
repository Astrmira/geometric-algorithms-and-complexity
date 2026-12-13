module

public import EpsNetsAnalysis.TwoB.ZeroWidth

@[expose] public section

namespace EpsNets3D.TwoB
noncomputable section
open scoped Classical
open Finset


open Upper

variable {R : Type} {ε l h D : ℝ}

def netSizes (f : R → Pt → Prop) (ε : ℝ) (P : Finset Pt) : Set ℕ :=
  {n | ∃ N, StrongNetAtLeast f ε P N ∧ N.card = n}

def optimum (f : R → Pt → Prop) (ε : ℝ) (P : Finset Pt) :=
  sInf (netSizes f ε P)

def optima (f : R → Pt → Prop) (ε : ℝ) : Set ℕ :=
  {n | ∃ P : Finset Pt, P.Nonempty ∧ optimum f ε P = n}

def worst (f : R → Pt → Prop) (ε : ℝ) :=
  sSup (optima f ε)

def attains (f : R → Pt → Prop) (ε : ℝ) :=
  ∃ P N : Finset Pt, P.Nonempty ∧ StrongNetAtLeast f ε P N ∧ N.card = worst f ε ∧
    ∀ T, StrongNetAtLeast f ε P T → N.card ≤ T.card

def Fits (f : R → Pt → Prop) (ε : ℝ) :=
  ∀ P : Finset Pt, P.Nonempty →
    ∃ N, StrongNetAtLeast f ε P N ∧ N.card ≤ worst f ε

theorem exact_maximum (f : R → Pt → Prop)
    (up : ∀ P : Finset Pt, P.Nonempty →
      ∃ N, StrongNetAtLeast f ε P N ∧ (N.card:ℝ) ≤ D) :
    attains f ε ∧ Fits f ε ∧ (worst f ε:ℝ) ≤ D := by
  have nonempty : (optima f ε).Nonempty :=
    ⟨_,{(0,0)},singleton_nonempty _,rfl⟩
  have lim {n} (u : n ∈ optima f ε) : (n:ℝ) ≤ D := by
    obtain ⟨P,p,rfl⟩ := u
    obtain ⟨N,g,b⟩ := up P p
    have q : N.card ∈ netSizes f ε P := ⟨N,g,rfl⟩
    exact le_trans (Nat.cast_le.mpr (Nat.sInf_le q)) b
  have bdd : BddAbove (optima f ε) := by
    refine ⟨⌈D⌉₊,fun n u => ?_⟩
    exact Nat.cast_le.mp ((lim u).trans (Nat.le_ceil _))
  have m := Nat.sSup_mem nonempty bdd
  have best (P : Finset Pt) (p : P.Nonempty) : ∃ N, StrongNetAtLeast f ε P N ∧ N.card = optimum f ε P := by
    obtain ⟨N,g,_⟩ := up P p
    exact Nat.sInf_mem (s := netSizes f ε P) ⟨N.card,N,g,rfl⟩
  refine ⟨?_,?_,lim m⟩
  · obtain ⟨P,n,e⟩ := m
    obtain ⟨N,g,v⟩ := best P n
    refine ⟨P,N,n,g,v.trans e,?_⟩
    intro T t
    rw [v]
    exact Nat.sInf_le (s := netSizes f ε P) ⟨T,t,rfl⟩
  · intro P n
    obtain ⟨N,g,v⟩ := best P n
    exact ⟨N,g,v.le.trans (le_csSup bdd (show optimum f ε P ∈ optima f ε from ⟨P,n,rfl⟩))⟩

def bucketQuery (l h : ℝ) (E : Window l h) (p : Pt) := E.val.contains p

/-- 单一轴比时常数有界，任意正宽度时无界。 -/
def loss (l h ε : ℝ) : ℕ := if l = h then 1 else invAck (1/ε)

theorem single_open_upper (hl : 0 < l) (ep : 0 < ε) (P : Finset Pt) (p : P.Nonempty) :
    ∃ N, StrongNetAtLeast (bucketQuery l l) ε P N ∧
      (N.card:ℝ) ≤ ((diskCost:ℝ)+1)/ε := by
  obtain ⟨N,⟨s,g⟩,b⟩ := single_ratio_upper hl ep P p
  refine ⟨N,⟨s,?_⟩,(le_div_iff₀ ep).mpr ?_⟩
  · intro E e
    have v : windowHit (h := l) (l := l) (E,false) = bucketQuery l l E :=
      funext fun p => propext (radial_lt _ _)
    obtain ⟨p,m,x⟩ := g (E,false) (by rwa [v])
    exact ⟨p,m,(radial_lt _ _).mp x⟩
  · rw [mul_comm]
    exact b.trans (le_add_of_nonneg_right zero_le_one)

/-- 直接计算最坏最小网大小的上下界，同时保证该最坏值确在某个非空有限输入上取到。 -/
theorem exact_order (hl : 0 < l) (lh : l ≤ h) :
    ∃ C : ℝ, 0 < C ∧ ∀ ε : ℝ, 0 < ε → ε < 1 →
      attains (bucketQuery l h) ε ∧ Fits (bucketQuery l h) ε ∧
      (loss l h ε:ℝ)/(1600000*ε) < worst (bucketQuery l h) ε ∧
      (worst (bucketQuery l h) ε:ℝ) ≤ C*loss l h ε/ε := by
  rcases lh.eq_or_lt with rfl|e
  · refine ⟨(diskCost:ℝ)+1,add_pos_of_nonneg_of_pos (Nat.cast_nonneg _) zero_lt_one,?_⟩
    intro ε ep eu
    obtain ⟨a,f,b⟩ := exact_maximum _ (single_open_upper hl ep)
    refine ⟨a,f,?_,?_⟩
    · obtain ⟨P,n,lw⟩ := single_ratio_lower hl ep eu
      obtain ⟨N,g,v⟩ := f P n
      have low := lw _ g.toStrict
      have j := mul_le_mul_of_nonneg_left (Nat.cast_le.mpr v) ep.le
      rw [loss,ite_eq_left rfl,Nat.cast_one,div_lt_iff₀ (by positivity : (0:ℝ) < 1600000*ε)]
      linarith only [low,j]
    · rw [loss,ite_eq_left rfl,Nat.cast_one,mul_one]
      exact b
  · obtain ⟨C,c,u⟩ := fixed_bucket_upper hl e
    refine ⟨C,c,?_⟩
    intro ε ep eu
    obtain ⟨a,f,b⟩ := exact_maximum (bucketQuery l h) (u ε ep)
    refine ⟨a,f,?_,?_⟩
    · obtain ⟨P,n,lw⟩ := inverse_ackermann_lower hl e ep eu
      obtain ⟨N,g,v⟩ := f P n
      have q : StrongNet (inside (lo := l) (hi := h)) ε P N := by
        apply lift_net _ g.toStrict
        intro E
        exact ⟨⟨E.val,E.property.1.le,E.property.2.1.le⟩,fun _ _ => Iff.rfl⟩
      rw [loss,ite_eq_right e.ne,div_lt_iff₀ (by positivity : (0:ℝ) < 1600000*ε),
        mul_comm (↑(worst _ _):ℝ)]
      exact (lw N q).trans_le (mul_le_mul_of_nonneg_left (Nat.cast_le.mpr v) (by positivity))
    · rw [loss,ite_eq_right e.ne]
      exact b

end
end EpsNets3D.TwoB
