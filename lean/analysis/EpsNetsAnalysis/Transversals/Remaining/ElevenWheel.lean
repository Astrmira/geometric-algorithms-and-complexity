module

public import EpsNetsAnalysis.Transversals.Remaining.ElevenSector

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
open Finset
open scoped Classical
noncomputable section

open FreeSites Nav
variable {I : Type} [Fintype I] {v : I → Space 4} {S T F : Finset I} {x y z : I}

structure Wheel (v : I → Space 4) (a b : I) (s : ℝ) (r : ℕ → I) (m : ℕ) : Prop where
  ab : a ≠ b
  edge : Face v {a,b}
  size : (rim v a b).card = m
  lower : 3 ≤ m
  upper : m ≤ 9
  maximal : ∀ T : Finset I, T.card = 2 → Face v T → (links v T).card ≤ m
  nz : s ≠ 0
  inside : ∀ i, i < m → r i ∈ rim v a b
  distinct : ∀ i j, i < j → j < m → r i ≠ r j
  orient : ∀ i j k, i < j → j < k → k < m → 0 < delta v a b s (r i) (r j) (r k)

def pairStart (x y : I) (p : ℕ → I) : ℕ → I
  | 0 => x
  | 1 => y
  | i+2 => p i

theorem Hull.wheel (g : Hull v) : ∃ a b s r m, Wheel v a b s r m := by
  obtain ⟨E,k,e,lo,hi,mx⟩ := g.maxEdge
  obtain ⟨a,b,ab,rfl⟩ := card_eq_two.mp k
  obtain ⟨x,hx⟩ := e.more g (by omega)
  change x ∈ rim v a b at hx
  have f := rim_face hx
  have out := rim_out hx
  have n : ({a,b,x} : Finset I).card = 3 := by simp [ab,out.1.symm,out.2.symm]
  obtain ⟨y,hy,z,hz,yz⟩ := f.two g n.le
  have ext (i) (h : i ∈ links v {a,b,x}) : i ∈ rim v a b ∧ x ≠ i ∧ Face v {a,b,x,i} := by
    obtain ⟨s,u⟩ := mem_links.mp h
    simp only [mem_insert,mem_singleton,not_or] at s
    have eq : ({a,b,x,i} : Finset I) = insert i {a,b,x} := by
      ext; simp only [mem_insert,mem_singleton];tauto
    have un : (insert i ({a,b,x} : Finset I)).card ≤ 5 := by
      exact (card_insert_le _ _).trans (by omega)
    refine ⟨mem_links.mpr ⟨by simp [s.1,s.2.1],u.sub g un ?_⟩,Ne.symm s.2.2,eq.symm ▸ u⟩
    exact insert_subset_insert _ (by simp)
  obtain ⟨ry,xy,fac⟩ := ext _ hy
  obtain ⟨rz,xz,_⟩ := ext _ hz
  obtain ⟨s,sn,u,su,ou⟩ := sector g ab hx ry xy fac rz xz yz.symm
  let m := (rim v a b).card
  let r := pairStart x y u
  have ins : ∀ i, i < m → r i ∈ rim v a b := by
    rintro (_|(_|i)) t
    · exact hx
    · exact ry
    exact (su i t).1
  have pref : ∀ i j, 0 < i → i < j → j < m → 0 < delta v a b s x (r i) (r j) := by
    rintro (_|(_|i)) (_|(_|j)) t l u <;> try omega
    · exact (su j u).2.2.2
    exact ou i j (by omega) u
  have ne : ∀ i j, i < j → j < m → r i ≠ r j := by
    intro i j lt h
    by_cases z : i = 0
    · subst i
      rcases j with _|(_|q)
      · omega
      · exact xy
      exact (su q h).2.1.symm
    have d := pref i j (by omega) lt h
    intro eq
    rw [eq] at d
    unfold delta at d
    have w : br v a b x (r j) (r j) = 0 := by
      linarith [br_swap3 v a b x (r j) (r j)]
    rw [w,mul_zero] at d
    exact lt_irrefl _ d
  refine ⟨a,b,s,r,m,ab,e,rfl,lo,hi,mx,sn,ins,ne,?_⟩
  intro i j k ij jk km
  by_cases z : i = 0
  · subst i;exact pref _ _ ij jk km
  exact spread (ins i (by omega)) (ins j (by omega)) (ins k km) hx
    (ne 0 j (by omega) (by omega)) (ne i j ij (by omega)) (ne j k jk km).symm
    (pref j k (by omega) jk km) (pref i j (by omega) ij (by omega))

end
end EpsNets3D.Transversals.Eleven
