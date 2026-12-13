module

public import EpsNetsAnalysis.TwoB.MarkedRows

@[expose] public section

namespace EpsNets3D.TwoB.Upper
noncomputable section
open scoped Classical
open Finset

variable {X V Y : Type} [Fintype X] {S : Finset V} {U M : V → X → Prop}
  {k A D K : ℕ} {g : V → Y} {z : Y → X → ℝ}

variable [Fintype V] {R : Finset V} {T : Finset X}

theorem Marked.per_group (m : Marked U M S g z k A D K)
    (h : ∀ x ∈ T, ExactPair M g x (view U S R x))
    (inj : Set.InjOn (view U S R) ↑T) (y : Y) (t : ∀ x ∈ T, view U S R x ⊆ group S g y) :
    T.card ≤ 16*(K*(group S g y).card+1)+1 := by
  let E (x : ↥T) := view U S R x.val
  have u (x : ↥T) : (E x).card = 2 := by
    obtain ⟨i,j,ne,_,_,_,p⟩ := h x.val x.property
    exact card_eq_two.mpr ⟨i,j,ne,p⟩
  have ie : Function.Injective E := fun x y e => Subtype.ext (inj x.property y.property e)
  have test (x : ↥T) (i : V) : i ∈ E x → i ∈ R ∧ i ∈ group S g y ∧ M i x.val := by
    intro a
    refine ⟨(mem_inter.mp a).2,t _ x.property a,?_⟩
    obtain ⟨j,l,_,_,b,c,p⟩ := h x.val x.property
    unfold E at a
    rw [p] at a
    rcases mem_insert.mp a with rfl|r
    · exact b
    · exact (mem_singleton.mp r).symm ▸ c
  have z' : Function.Injective (z y ∘ (Subtype.val : ↥T → X)) := by
    intro x w e
    apply ie
    apply eq_of_subset_of_card_le _ (by rw [u,u])
    intro i a
    obtain ⟨r,j,_⟩ := test x i a
    have c := in_rows.mp (mem_inter.mp a).1
    exact mem_inter.mpr ⟨in_rows.mpr ⟨c.1,(m.tie y x.val w.val e _ j).mp c.2⟩,r⟩
  have out (x : ↥T) (i : V) (r : i ∈ R) (v : U i x.val) (s : i ∈ S) : i ∈ E x :=
    mem_inter.mpr ⟨in_rows.mpr ⟨s,v⟩,r⟩
  have result := (m.cap y).pairs (S ∩ R) Subtype.val E u ie z'
    (fun x i e => ⟨mem_inter.mpr ⟨(in_rows.mp (mem_inter.mp e).1).1,(test x i e).1⟩,
      (test x i e).2⟩)
    (fun x i a v => out x i (mem_inter.mp a).2 v (mem_inter.mp a).1)
  simpa only [Fintype.card_coe] using result

theorem Marked.count_pairs (m : Marked U M S g z k A D K)
    (h : ∀ x ∈ T, ExactPair M g x (view U S R x)) :
    (T.image (view U S R)).card ≤ (16*K+17)*S.card := by
  obtain ⟨W,s,inj,sz⟩ := DS.representatives T (view U S R)
  let B := fun y => W.filter (fun x => view U S R x ⊆ group S g y)
  have sub : W ⊆ (S.image g).biUnion B := by
    intro x hx
    obtain ⟨i,j,_,e,_,_,p⟩ := h x (s hx)
    have si : i ∈ S := (in_rows.mp (mem_inter.mp
      (show i ∈ view U S R x by rw [p]; simp)).1).1
    refine mem_biUnion.mpr ⟨g i,mem_image_of_mem _ si,mem_filter.mpr ⟨hx,?_⟩⟩
    intro v hv
    refine mem_filter.mpr ⟨(in_rows.mp (mem_inter.mp hv).1).1,?_⟩
    rw [p] at hv
    rcases mem_insert.mp hv with rfl|r
    · rfl
    · exact (congrArg g (mem_singleton.mp r)).trans e.symm
  have per (y : Y) : (B y).card ≤ 16*K*(group S g y).card+17 := by
    have u : B y ⊆ W := filter_subset _ _
    have a := m.per_group (T := B y) (R := R) (fun _ x => h _ (s (u x)))
      (inj.mono u) y (fun _ x => (mem_filter.mp x).2)
    linarith only [a]
  have tot : ∑ y ∈ S.image g, (group S g y).card = S.card := by
    symm
    exact card_eq_sum_card_fiberwise (f := g) (fun _ b => mem_image_of_mem _ b)
  rw [sz]
  apply (card_le_card sub).trans
  apply card_biUnion_le.trans
  apply (sum_le_sum (fun y _ => per y)).trans
  rw [sum_add_distrib,← mul_sum,tot,sum_const,smul_eq_mul]
  linarith only [show (S.image g).card ≤ S.card from card_image_le]

/-- 交量门槛为 k 除以下面的整数。线性依赖 K 是上界保阶的关键。 -/
def factor (A : ℕ) := 64*H*2^(H*A)*34*A+1

def cutoff (A K : ℕ) := factor A*(K+1)

theorem cutoff_pos (A K : ℕ) : 0 < cutoff A K :=
  Nat.mul_pos (Nat.succ_pos _) (Nat.succ_pos _)

theorem Marked.impossible (m : Marked U M S g z k A (cutoff A K) K)
    (pos : 0 < Fintype.card X) (a : 1 ≤ A) (h : Large U S k A) : False := by
  obtain ⟨R,T,u,v⟩ := m.isolate
  have x := m.many a h
  have b := (m.charge_pairs v).trans (Nat.mul_le_mul_right k (m.count_pairs v))
  let n := Fintype.card X
  let d := cutoff A K
  have y : d*T.card ≤ (16*K+17)*2*A*n := by
    change d*T.card ≤ (16*K+17)*S.card*k at b
    have hi : S.card*k ≤ 2*A*n := h.hi
    linarith only [b,Nat.mul_le_mul_left (16*K+17) hi]
  have w : n ≤ 64*H*2^(H*A)*T.card := by
    linarith only [x,Nat.mul_le_mul_left (64*H) u]
  have e := (Nat.mul_le_mul_left d w).trans
    (by rw [mul_left_comm d]; exact Nat.mul_le_mul_left _ y :
      d*(64*H*2^(H*A)*T.card) ≤ 64*H*2^(H*A)*((16*K+17)*2*A*n))
  unfold d cutoff factor at e
  change 0 < n at pos
  linarith only [e,pos,Nat.zero_le (K*n),Nat.zero_le (H*2^(H*A)*K*A*n)]


end
end EpsNets3D.TwoB.Upper
