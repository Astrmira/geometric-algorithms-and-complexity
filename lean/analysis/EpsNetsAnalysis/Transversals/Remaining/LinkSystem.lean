module

public import EpsNetsAnalysis.Transversals.Remaining.LinkFill
public import EpsNetsAnalysis.Transversals.Remaining.CubicCut
public import EpsNetsAnalysis.Transversals.Remaining.SparseCell
public import EpsNetsAnalysis.Transversals.Remaining.CellDegree
public import EpsNetsAnalysis.Transversals.Remaining.CellScore

@[expose] public section
namespace EpsNets3D.Transversals.LongGap
open Finset
open scoped Classical
noncomputable section

abbrev Bundle (E T : Type) (g : ℕ) := (E × Socket g) ≃ (T × Pin)
abbrev Column (V E T : Type) (g : ℕ) := V ⊕ (E × Fin (2*g)) ⊕ (T × CellV g)
abbrev Row (E T : Type) (g : ℕ) := (E × Panel g) ⊕ (T × CellE g)


variable {g : ℕ} {V E T : Type} [Fintype V] [Fintype E]
variable (G : Cubic V E) (D : Bundle E T g)

def source (v : V) : Column V E T g := .inl v
def lane (e : E) (j : Fin (2*g)) : Column V E T g := .inr (.inl (e,j))
def group (t : T) (v : CellV g) : Column V E T g := .inr (.inr (t,v))

def plug (e : E) (p : Socket g) : Column V E T g :=
  group (D (e,p)).1 (port g (D (e,p)).2)

def stripe (e : E) : Tri (Column V E T g) (Panel g)
  | .inl j => ![front (source (G.left e)) (lane e) j,
    back (source (G.right e)) (lane e) j,plug D e (.inl j)]
  | .inr i => ![lane e i,plug D e (.inr (i,true)),plug D e (.inr (i,false))]

def matrix (r : Row E T g) : Pin → Column V E T g :=
  match r with
  | .inl (e,l) => stripe G D e l
  | .inr (t,y) => fun j => group t (cell g y j)

omit [Fintype V] [Fintype E] in
theorem plug_eq {e f : E} {p q : Socket g}
    (t : plug (V:=V) D e p = plug D f q) : e=f ∧ p=q := by
  have b := Sum.inr.inj (Sum.inr.inj t)
  have c := congrArg Prod.fst b
  have j : D (e,p) = D (f,q) :=
    Prod.ext c (port_inj g (congrArg Prod.snd b))
  exact Prod.mk.inj (D.injective j)

omit [Fintype V] [Fintype E] in
theorem put_inj (t : T) : Function.Injective (group (E:=E) (V:=V) (g:=g) t) :=
  fun _ _ z => congrArg Prod.snd (Sum.inr.inj (Sum.inr.inj z))

theorem link_separated (a : 0 < g) (e : E) (j : Fin (2*g+1)) :
    front (source (T:=T) (G.left e)) (lane e) j ≠ back (source (G.right e)) (lane (g:=g) e) j := by
  by_cases n : j=0
  · have b : (0 : Fin (2*g+1)) = (⟨0,by omega⟩ : Fin (2*g)).castSucc := rfl
    rw [n,front_start,b,back_cast]
    exact Sum.inl_ne_inr
  obtain ⟨u,rfl⟩ := Fin.exists_succ_eq_of_ne_zero n
  rw [front_succ]
  by_cases b : u.succ = Fin.last (2*g)
  · rw [b,back_end]
    exact Sum.inr_ne_inl
  let v : Fin (2*g) := ⟨u.succ.val,(Fin.lt_last_iff_ne_last.mpr b)⟩
  have h : v.castSucc = u.succ := rfl
  rw [← h,back_cast]
  have y : u ≠ v := by
    intro k;have t := congrArg Fin.val k
    change u.val=u.val+1 at t;omega
  simp [lane,y]

end
end EpsNets3D.Transversals.LongGap
