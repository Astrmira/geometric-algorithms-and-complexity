module

public import EpsNetsAnalysis.TwoB.GuardPlan

@[expose] public section

namespace EpsNets3D.TwoB.Upper
noncomputable section
open scoped Classical
open Finset

variable {P X V : Type} [Fintype X] {I S : Finset V} {C B : V → P → Prop} {U : V → X → Prop}
  {k r A L : ℕ} {G : V → Finset P}

theorem copy_count (B : V → P → Prop) (p : X → P) (d : X → ℕ) (i : V) :
    (col (liftRows (fun a : Σ x, Fin (d x) => p a.1) B) i).card =
    ∑ x ∈ col (liftRows p B) i, d x := by
  unfold col
  rw [card_filter_sum, Fintype.sum_sigma, sum_filter]
  apply sum_congr rfl
  intro x _
  by_cases h : B i (p x) <;> simp [liftRows,h]

omit [Fintype X] in
theorem join_cover {J T : Finset V} {N N' : Finset P} (s : I ⊆ J ∪ T)
    (h : Covers C J N) (h' : Covers C T N') : Covers C I (N ∪ N') := by
  intro i hi
  rcases mem_union.mp (s hi) with a|a
  · obtain ⟨p,hp,u⟩ := h i a
    exact ⟨p,mem_union_left _ hp,u⟩
  · obtain ⟨p,hp,u⟩ := h' i a
    exact ⟨p,mem_union_right _ hp,u⟩

theorem budget {n x y z : ℕ} (a : 1 ≤ A) (c : x*(2*k) ≤ 8*A*L*n)
    (d : y*k ≤ 2*A*L*n) (e : z*(32*A*k) ≤ 8*A*L*(4*A*n)) :
    (x+y+z)*k ≤ 8*A*L*n := by
  have u : z*k ≤ A*L*n := by
    apply le_of_mul_le_mul_left _ (show 0 < 32*A by omega)
    linarith only [e]
  linarith only [u,c,d,Nat.zero_le (A*L*n)]

/-- 按总行数除以门槛的整数部分归纳，无需选择最优分数权。 -/
theorem Strategy.integral (s : Strategy C B I r A L) (a : 1 ≤ A) (d : ℕ) :
    ∀ (X : Type) [Fintype X] (p : X → P) (J : Finset V), J ⊆ I →
      ∀ k, 0 < k → 128 ∣ k → Fintype.card X ≤ r*k → Fintype.card X < d*k →
      (∀ i ∈ J, k ≤ (col (liftRows p B) i).card) →
      ∃ N, Covers C J N ∧ N.card*k ≤ 8*A*L*Fintype.card X := by
  induction d with
  | zero =>
    intro X inst p J sub k hk mult nr nd h
    omega
  | succ d ih =>
    intro X inst p J sub k hk mult nr nd h
    let n := Fintype.card X
    by_cases b : n < k
    · refine ⟨∅,fun i hi => False.elim (b.not_ge ((h i hi).trans (card_le_univ _))),by simp⟩
    have nk : k ≤ n := le_of_not_gt b
    have n0 : 0 < n := lt_of_lt_of_le hk nk
    change n < (d+1)*k at nd
    have dp : 0 < d := by by_contra! e; rw [show d = 0 by omega] at nd; simp at nd; omega
    have dk : n < d*(2*k) := by linarith only [nd,Nat.le_mul_of_pos_left k dp]
    let U := liftRows p B
    let T := J.filter fun i => 2*k ≤ (col U i).card
    let Q := J.filter fun i => (col U i).card < 2*k
    have subT : T ⊆ I := (filter_subset _ _).trans sub
    have subQ : Q ⊆ I := (filter_subset _ _).trans sub
    have band : Band U Q k := ⟨hk,n0,nk,mult,
      fun _ y => h _ (mem_filter.mp y).1,fun _ y => (mem_filter.mp y).2⟩
    obtain ⟨D,ch,bh⟩ := ih X p T subT (2*k) (by omega) (dvd_mul_of_dvd_right mult _)
      (by linarith only [nr]) dk (fun _ h => (mem_filter.mp h).2)
    obtain ⟨G,g⟩ := s X p Q subQ k nr band
    obtain ⟨F,w,bf,bw,t⟩ := g.greedy band a
    let R := Q.filter fun i => ¬ Meets C i F
    let Y := Σ x, Fin (w x)
    let q := fun x : Y => p x.1
    have size : Fintype.card Y ≤ 4*A*n := by
      unfold Y
      simpa only [Fintype.card_sigma,Fintype.card_fin,n] using bw
    have rr : Fintype.card Y ≤ r*(32*A*k) := by
      change n ≤ r*k at nr
      linarith only [size,Nat.mul_le_mul_left (4*A) nr,Nat.zero_le (A*r*k)]
    have dd : Fintype.card Y < d*(32*A*k) := by
      linarith only [size,Nat.mul_lt_mul_of_pos_left dk (show 0 < 4*A by omega),
        Nat.zero_le (d*A*k)]
    have rich (i : V) (hi : i ∈ R) : 32*A*k ≤ (col (liftRows q B) i).card := by
      rw [copy_count]
      exact t i (mem_filter.mp hi).1 (mem_filter.mp hi).2
    obtain ⟨N,cn,bn⟩ := ih Y q R ((filter_subset _ _).trans subQ) (32*A*k)
      (by positivity) (dvd_mul_of_dvd_right mult _) rr dd rich
    refine ⟨D ∪ F ∪ N,?_,?_⟩
    · intro i hi
      by_cases u : 2*k ≤ (col U i).card
      · obtain ⟨x,hx,l⟩ := ch i (mem_filter.mpr ⟨hi,u⟩)
        exact ⟨x,mem_union_left _ (mem_union_left _ hx),l⟩
      by_cases v : Meets C i F
      · obtain ⟨x,hx,l⟩ := v
        exact ⟨x,mem_union_left _ (mem_union_right _ hx),l⟩
      obtain ⟨x,hx,l⟩ := cn i (mem_filter.mpr ⟨mem_filter.mpr ⟨hi,lt_of_not_ge u⟩,v⟩)
      exact ⟨x,mem_union_right _ hx,l⟩
    · exact (Nat.mul_le_mul_right k ((card_union_le _ _).trans
        (Nat.add_le_add_right (card_union_le _ _) _))).trans
        (budget a bh bf (bn.trans (Nat.mul_le_mul_left _ size)))

/-- 最初每行分为 128 个同权副本，因而不必对用户给出的整数门槛作整除假设。 -/
theorem Strategy.cover (s : Strategy C B I r A L) (a : 1 ≤ A)
    (p : X → P) (hk : 0 < k) (nr : Fintype.card X ≤ r*k)
    (h : ∀ i ∈ I, k ≤ (col (liftRows p B) i).card) :
    ∃ N, Covers C I N ∧ N.card*k ≤ 8*A*L*Fintype.card X := by
  let Y := Σ _x : X, Fin 128
  let q := fun y : Y => p y.1
  have sz : Fintype.card Y = Fintype.card X*128 := by
    unfold Y
    simp
  have r' : Fintype.card Y ≤ r*(128*k) := by
    rw [sz]
    linarith only [nr]
  have d' : Fintype.card Y < (r+1)*(128*k) := by linarith only [r',hk]
  have cnt (i : V) (hi : i ∈ I) : 128*k ≤ (col (liftRows q B) i).card := by
    rw [copy_count B p (fun _ => 128),sum_const,smul_eq_mul]
    linarith only [h i hi]
  obtain ⟨N,net,b⟩ := s.integral a (r+1) Y q I (by exact Subset.rfl) (128*k)
    (by omega) (dvd_mul_right _ _) r' d' cnt
  rw [sz] at b
  exact ⟨N,net,by linarith only [b]⟩


end
end EpsNets3D.TwoB.Upper
