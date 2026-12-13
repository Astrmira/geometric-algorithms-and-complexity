module

public import EpsNetsAnalysis.TwoB.DSSwitch

@[expose] public section

namespace EpsNets3D.TwoB.DS
noncomputable section
open scoped Classical
open Finset

variable {P V : Type} {I : Finset V} {z : P → ℝ} {M C : V → P → Prop} {K : ℕ}

/-- 该行必须有正标签的标记，负标签则要在完整迹外。 -/
def Flag (M C : V → P → Prop) (i j : V) (p : P) := M i p ∧ ¬ C j p

def NoFour (I : Finset V) (z : P → ℝ) (M C : V → P → Prop) :=
  ∀ i ∈ I, ∀ j ∈ I, i ≠ j → ∀ p q r s,
    z p < z q → z q < z r → z r < z s →
    Flag M C i j p → Flag M C j i q → Flag M C i j r → Flag M C j i s → False

def NoFive (I : Finset V) (z : P → ℝ) (M C : V → P → Prop) :=
  ∀ i ∈ I, ∀ j ∈ I, i ≠ j → ∀ p q r s t,
    z p < z q → z q < z r → z r < z s → z s < z t →
    Flag M C i j p → Flag M C j i q → Flag M C i j r → Flag M C j i s →
    Flag M C i j t → False

/-- 读取实际换名词。每个方向只保留一个行见证。 -/
def Reads (I : Finset V) (z : P → ℝ) (M C : V → P → Prop) (S : Finset ℝ) (f : ℝ → V) :=
  ∀ x ∈ S, f x ∈ I ∧ ∃ p, z p = x ∧ M (f x) p ∧ ∀ y ∈ S, f y ≠ f x → ¬ C (f y) p

def Cap (I : Finset V) (z : P → ℝ) (M C : V → P → Prop) (K : ℕ) :=
  ∀ (S T : Finset ℝ) (f : ℝ → V), Reads I z M C S f → Changes S T f →
    T.card ≤ K*I.card+1

theorem Reads.size {S : Finset ℝ} {f : ℝ → V} (h : Reads I z M C S f) :
    (S.image f).card ≤ I.card := by
  apply card_le_card
  intro y hy
  obtain ⟨x,hx,rfl⟩ := mem_image.mp hy
  exact (h x hx).1

theorem NoFour.cap (h : NoFour I z M C) : Cap I z M C 4 := by
  intro S T f r c
  have u : Two f S := by
    intro a ha b hb d hd e he l m n ne x y
    obtain ⟨ia,p,pa,mp,np⟩ := r _ ha
    obtain ⟨ib,q,qb,mq,nq⟩ := r _ hb
    obtain ⟨_,s,sd,ms,ns⟩ := r _ hd
    obtain ⟨_,t,te,mt,nt⟩ := r _ he
    apply h _ ia _ ib ne p q s t (by rwa [pa,qb]) (by rwa [qb,sd]) (by rwa [sd,te])
    · exact ⟨mp,np b hb ne.symm⟩
    · exact ⟨mq,nq a ha ne⟩
    · exact ⟨x.symm ▸ ms,ns b hb (ne.symm.trans_eq x)⟩
    · exact ⟨y.symm ▸ mt,nt a ha (ne.trans_eq y)⟩
  exact (u.changes c).trans (by have := r.size; omega)

theorem NoFive.cap {i : ℕ} (h : NoFive I z M C) (b : 2*I.card+1 ≤ ack i 3) :
    Cap I z M C (52*(i+1)) := by
  intro S T f r c
  have u : Three f S := by
    intro a ha b hb d hd e he w hw l m n k ne x y z'
    obtain ⟨ia,p,pa,mp,np⟩ := r _ ha
    obtain ⟨ib,q,qb,mq,nq⟩ := r _ hb
    obtain ⟨_,s,sd,ms,ns⟩ := r _ hd
    obtain ⟨_,t,te,mt,nt⟩ := r _ he
    obtain ⟨_,v,vw,mv,nv⟩ := r _ hw
    apply h _ ia _ ib ne p q s t v (by rwa [pa,qb]) (by rwa [qb,sd])
      (by rwa [sd,te]) (by rwa [te,vw])
    · exact ⟨mp,np b hb ne.symm⟩
    · exact ⟨mq,nq a ha ne⟩
    · exact ⟨x.symm ▸ ms,ns b hb (ne.symm.trans_eq x)⟩
    · exact ⟨y.symm ▸ mt,nt a ha (ne.trans_eq y)⟩
    · exact ⟨(x.trans z').symm ▸ mv,nv b hb (ne.symm.trans_eq (x.trans z'))⟩
  exact (u.changes c (i := i) (by have := r.size; omega)).trans
    ((Nat.mul_le_mul_left _ r.size).trans (Nat.le_succ _))

/-- 一批二元型的所在行不需要在原全集上深度为二，
只需在先前抽到的同一份标签子族 A 内满足要求。 -/
theorem Cap.pairs [Fintype V] {Y : Type} [Fintype Y] (h : Cap I z M C K)
    (A : Finset V) (p : Y → P) (E : Y → Finset V)
    (u : ∀ x, (E x).card = 2) (e : Function.Injective E)
    (inj : Function.Injective (z ∘ p))
    (mem : ∀ x i, i ∈ E x → i ∈ A ∧ i ∈ I ∧ M i (p x))
    (out : ∀ x i, i ∈ A → C i (p x) → i ∈ E x) :
    Fintype.card Y ≤ 16*(K*I.card+1)+1 := by
  obtain ⟨R,L,nL,hp,hd⟩ := intervals _ inj E u e
  by_cases zL : L = ∅
  · rw [zL,card_empty] at nL
    omega
  obtain ⟨b,hb⟩ := nonempty_iff_ne_empty.mpr zL
  obtain ⟨_,i,j,_,_,_⟩ := hp b hb
  let Z := univ.filter (fun x => ∃ i : V, E x ∩ R = {i})
  let S := Z.image (z ∘ p)
  let key := z ∘ p
  have aux (a : ℝ) : ∃ i, ∀ x : Y, key x = a → x ∈ Z → E x ∩ R = {i} := by
    by_cases ha : a ∈ S
    · obtain ⟨x,hx,rfl⟩ := mem_image.mp ha
      obtain ⟨k,hk⟩ := (mem_filter.mp hx).2
      exact ⟨k,fun y hy _ => (inj hy).symm ▸ hk⟩
    · exact ⟨i,fun x e h => False.elim (ha (mem_image.mpr ⟨x,h,e⟩))⟩
  choose f hf using aux
  have sing (x : Y) (k : V) (a : E x ∩ R = {k}) :
      key x ∈ S ∧ f (key x) = k := by
    have z : x ∈ Z := mem_filter.mpr ⟨mem_univ _,k,a⟩
    exact ⟨mem_image_of_mem _ z,singleton_injective ((hf _ x rfl z).symm.trans a)⟩
  have data (x : ℝ) (hx : x ∈ S) :
      ∃ y : Y, key y = x ∧ E y ∩ R = {f x} ∧ f x ∈ A ∧ f x ∈ R ∧ f x ∈ I ∧ M (f x) (p y) := by
    obtain ⟨y,hy,rfl⟩ := mem_image.mp hx
    have eq := hf _ y rfl hy
    have v : f (key y) ∈ E y ∩ R := by rw [eq]; simp
    obtain ⟨t,g⟩ := mem_inter.mp v
    obtain ⟨a,b,c⟩ := mem _ _ t
    exact ⟨y,rfl,eq,a,g,b,c⟩
  have read : Reads I z M C S f := by
    intro x hx
    obtain ⟨y,e,r,_,_,i,b⟩ := data _ hx
    refine ⟨i,p y,e,b,?_⟩
    intro v hv ne t
    obtain ⟨_,_,_,a,d,_⟩ := data _ hv
    have l : f v ∈ E y ∩ R := mem_inter.mpr ⟨out y _ a t,d⟩
    rw [r,mem_singleton] at l
    exact ne l
  have lt (v) (hv : v ∈ L) : key v.1 < key v.2 ∧ f (key v.1) ≠ f (key v.2) := by
    obtain ⟨l,i,j,d,a,b⟩ := hp v hv
    exact ⟨l,by rw [(sing _ _ a).2,(sing _ _ b).2]; exact d⟩
  have ends (v) (hv : v ∈ L) : key v.1 ∈ S ∧ key v.2 ∈ S := by
    obtain ⟨_,_,_,_,a,b⟩ := hp v hv
    exact ⟨(sing _ _ a).1,(sing _ _ b).1⟩
  obtain ⟨T,sz,ch⟩ := change_endpoints key inj L lt hd ends
  have := h S T f read ch
  omega


end
end EpsNets3D.TwoB.DS
