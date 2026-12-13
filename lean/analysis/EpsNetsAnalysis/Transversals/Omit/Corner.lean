module

public import EpsNetsAnalysis.Transversals.Omit.Fixed

@[expose] public section

namespace EpsNets3D.Transversals.Omit
noncomputable section
open scoped Classical
open Finset


open Grid Shallow Real
variable {α ρ : Type} {R : ρ → α → Prop} {N k m r : ℕ}

open DigitPaths GridCorners
variable {n : ℕ}

def addr (p : Fin n × Fin m) := m*p.1.val + (m-1-p.2.val)

theorem rowstep {p t : Fin n × Fin m} (h : p.1 < t.1) :
    addr p < addr t := by
  have e := Nat.mul_le_mul_left m (show p.1.val+1 ≤ t.1.val from h)
  rw [Nat.mul_add,Nat.mul_one] at e
  unfold addr
  omega

theorem addr_lt (u : n ≤ m) (p : Fin n × Fin m) : addr p < m^2 := by
  have e := Nat.mul_le_mul_left m (show p.1.val+1 ≤ m from p.1.isLt.trans_le u)
  rw [Nat.mul_add,Nat.mul_one] at e
  rw [sq,addr]
  omega

theorem addr_inj : Function.Injective (addr (n:=n) (m:=m)) := by
  intro p t e
  have a : p.1 = t.1 := by
    rcases lt_trichotomy p.1 t.1 with h|h|h
    · exact False.elim ((rowstep h).ne e)
    · exact h
    exact False.elim ((rowstep h).ne e.symm)
  refine Prod.ext a (Fin.ext ?_)
  rw [addr,addr,a] at e
  omega

theorem pair_path {a d : Fin n} {b c : Fin m} (u : n ≤ m) (h : a < d) (l : b < c) :
    path m 2 (addr (a,c)) (addr (d,b)) =
    ({(a,b),(a,c),(d,b)} : Finset _).image addr := by
  let x := addr (a,c)
  let y := addr (a,b)
  let z := addr (d,b)
  have xz : x < z := rowstep h
  have bnd : z-x < m^2 := lt_of_le_of_lt (Nat.sub_le ..) (addr_lt u _)
  have e : z-x = (c.val-b.val)+m*(d.val-a.val) := by
    rw [Nat.mul_sub]
    have := Nat.mul_le_mul_left m (show a.val ≤ d.val from h.le)
    dsimp [x,z,addr]
    omega
  have eq : x+(z-x)%m = y := by
    rw [e,Nat.add_mul_mod_self_left,Nat.mod_eq_of_lt (by omega : c.val-b.val < m)]
    dsimp [x,y,addr]
    omega
  have eq2 : x+(z-x)%(m^2) = z := by rw [Nat.mod_eq_of_lt bnd]; omega
  change path m 2 x z = _
  rw [path,show range (2+1) = ({0,1,2}:Finset ℕ) from by decide]
  ext w
  simp only [image_insert,image_singleton,mem_insert,mem_singleton,atStep,pow_zero,pow_one,
    Nat.mod_one,Nat.add_zero,eq,eq2]
  change (w=x ∨ w=y ∨ w=z) ↔ w=y ∨ w=x ∨ w=z
  tauto

open Grid Shallow Real
variable {α ρ : Type} {R : ρ → α → Prop} {N k m r : ℕ}

open DigitPaths GridCorners

variable {n : ℕ}

theorem Carries.rect (h : Carries R) (q : 2 ≤ m) (u : n ≤ m)
    (p : 0 < N) (v : N ≤ n*m) : N+1 ≤ H R N 3 + (n+m) := by
  obtain ⟨f,g,t⟩ := h m 2 q
  let F : Fin n × Fin m → α := f ∘ addr
  have inj : Function.Injective F := g.comp addr_inj
  let U := (univ : Finset (Fin n × Fin m)).image F
  have c : U.card = n*m := by rw [show U=univ.image F from rfl, card_image_of_injective _ inj];simp
  obtain ⟨P,s,w⟩ := exists_subset_card_eq (v.trans_eq c.symm)
  obtain ⟨S,net,r⟩ := least R (by positivity : (0:ℝ)<(3:ℕ)/N)
    (card_pos.mp (p.trans_eq w.symm) : P.Nonempty)
  have a : S.card ≤ H R N 3 := le_csSup (fixed_bdd R p (by decide)) ⟨P,w,r.symm⟩
  let T := univ.filter fun y => F y ∈ P \ S
  have sub : P \ S ⊆ T.image F := by
    intro z hz
    obtain ⟨i,hi,rfl⟩ := mem_image.mp (s (mem_sdiff.mp hz).1)
    exact mem_image.mpr ⟨i, mem_filter.mpr ⟨hi, hz⟩, rfl⟩
  have num : N - S.card ≤ T.card := by
    have g1 := (card_le_card sub).trans card_image_le
    rwa [card_sdiff_of_subset net.1,w] at g1
  have np : 0 < n := Nat.pos_of_ne_zero (fun eq => by simp [eq] at v;omega)
  suffices T.card+1 ≤ n+m by omega
  apply corner_bound T np
  intro i j d l id jl ij il dj
  let E : Finset (Fin n × Fin m) := {(i,j),(i,l),(d,j)}
  have eT : E ⊆ T := by simp [E,insert_subset_iff,ij,il,dj]
  obtain ⟨B,rB⟩ := t (addr (i,l)) (addr (d,j)) (rowstep id).le (addr_lt u _)
  have hit (y : Fin n × Fin m) : R B (F y) ↔ y ∈ E := by
    rw [show F y = f (addr y) from rfl,rB _ (addr_lt u _),pair_path u id jl]
    simp only [E,mem_image,addr_inj.eq_iff,exists_eq_right]
  have e3 : E.card = 3 := by simp [E,id.ne,jl.ne]
  have ge : 3 ≤ (P.filter (R B)).card := by
    rw [←e3,←card_image_of_injective E inj]
    apply card_le_card
    intro z hz
    obtain ⟨y,e,rfl⟩ := mem_image.mp hz
    exact mem_filter.mpr ⟨(mem_sdiff.mp (mem_filter.mp (eT e)).2).1,(hit y).mpr e⟩
  obtain ⟨z,hz,hb⟩ := net.2 B (by rw [w,div_mul_cancel₀ _ (by positivity)];exact_mod_cast ge)
  obtain ⟨y,_,rfl⟩ := mem_image.mp (s (net.1 hz))
  exact (mem_sdiff.mp (mem_filter.mp (eT ((hit y).mp hb))).2).2 hz

theorem pair_size (h : 1 < N) :
    ∃ m n : ℕ, 2 ≤ m ∧ n ≤ m ∧ N ≤ n*m ∧ n+m = ⌈2*√(N:ℝ)⌉₊ := by
  let c := ⌈2*√(N:ℝ)⌉₊
  have a : 4*N ≤ c^2 := by
    have l : 2*√(N:ℝ) ≤ c := Nat.le_ceil _
    have g : 4*(N:ℝ) ≤ (c:ℝ)^2 := by nlinarith [sq_sqrt (Nat.cast_nonneg N),pow_le_pow_left₀ (by positivity) l 2]
    exact_mod_cast g
  let n := c/2
  let m := c-n
  have t : n+m=c := by dsimp [m,n]; omega
  have b : n ≤ m := by dsimp [m,n]; omega
  have e : m=n ∨ m=n+1 := by dsimp [m,n];omega
  have z : c^2 ≤ 4*(n*m)+1 := by
    rw [←t]
    rcases e with e|e <;> rw [e] <;> nlinarith
  have g : N ≤ n*m := by omega
  exact ⟨m,n,by nlinarith,b,g,t⟩

theorem Carries.three (h : Carries R) (p : 0 < N) :
    N+1 ≤ H R N 3 + ⌈2*√(N:ℝ)⌉₊ := by
  rcases (show 1 ≤ N from p).eq_or_lt with l|l
  · subst N
    norm_num
  obtain ⟨m,n,q,u,w,e⟩ := pair_size l
  exact e ▸ h.rect q u p w

theorem thousand_three (h : Carries R) : 937 ≤ H R 1000 3 := by
  have e := h.rect (m:=32) (n:=32) (by decide) (by decide)
    (by decide : 0 < 1000) (by decide)
  omega

end
end EpsNets3D.Transversals.Omit
